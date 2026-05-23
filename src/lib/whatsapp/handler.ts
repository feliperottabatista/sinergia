import { prisma } from "@/lib/prisma";
import { pickModel } from "@/lib/ai/router";
import { resolveAgent, stripAgentCommand } from "@/lib/whatsapp/router";
import { sendText, whatsAppCredentialsFromEnv, normalizePhone } from "@/lib/whatsapp/client";
import { logUsage } from "@/lib/ai/logger";
import type { ChatMessage } from "@/lib/ai/types";

/**
 * Trata uma única mensagem inbound do WhatsApp:
 *
 *  1. Identifica o contato (cria se necessário, vinculado ao consultor titular).
 *  2. Decide qual agente vai responder (router heurístico ou /agente <slug>).
 *  3. Monta o contexto com as últimas mensagens da conversa.
 *  4. Chama o LLM via pickModel().
 *  5. Persiste a resposta e envia de volta pelo Cloud API.
 *
 * O parâmetro `ownerUserId` é o consultor dono do número de WhatsApp Business
 * (o usuário do nosso sistema que conectou a integração). Em uma instalação
 * single-tenant é o admin; em multi-tenant será resolvido pelo phoneNumberId.
 */
export interface InboundMessage {
  from: string; // telefone do cliente em E.164 sem "+"
  text: string;
  wamid?: string;
  contactName?: string;
}

export async function handleInbound(
  ownerUserId: string,
  msg: InboundMessage,
): Promise<{ replyWamid: string | null; agentSlug: string }> {
  const { e164 } = normalizePhone(msg.from);

  // 1. Contato
  const contact = await prisma.whatsAppContact.upsert({
    where: { userId_phoneNumber: { userId: ownerUserId, phoneNumber: e164 } },
    create: {
      userId: ownerUserId,
      phoneNumber: e164,
      name: msg.contactName,
      optedIn: true,
      lastSeenAt: new Date(),
    },
    update: {
      lastSeenAt: new Date(),
      name: msg.contactName ?? undefined,
    },
  });

  // 2. Agentes ativos e roteamento
  const agents = await prisma.agent.findMany({ where: { isActive: true } });
  const { agent, reason } = resolveAgent({
    message: msg.text,
    contactDefaultAgentId: contact.defaultAgentId,
    agents,
  });

  // 3. Conversa ativa por (contato, agente). Sem encontrada, cria.
  let conversation = await prisma.whatsAppConversation.findFirst({
    where: { contactId: contact.id, agentId: agent.id, status: "active" },
  });
  if (!conversation) {
    conversation = await prisma.whatsAppConversation.create({
      data: { contactId: contact.id, agentId: agent.id },
    });
  }

  // 4. Persiste mensagem inbound
  await prisma.whatsAppMessage.create({
    data: {
      conversationId: conversation.id,
      direction: "inbound",
      wamid: msg.wamid,
      text: msg.text,
      status: "received",
    },
  });

  // 5. Histórico para contexto: últimas 10 mensagens ANTERIORES à mais recente
  // (a mensagem que acabamos de inserir é re-aplicada no final, já sem o
  //  prefixo "/agente <slug>" — para o LLM ver o conteúdo real).
  const previous = await prisma.whatsAppMessage.findMany({
    where: { conversationId: conversation.id },
    orderBy: { createdAt: "desc" },
    skip: 1,
    take: 10,
  });
  previous.reverse();

  const messages: ChatMessage[] = [
    { role: "system", content: agent.systemPrompt },
    {
      role: "system",
      content: [
        "Você está respondendo via WhatsApp ao cliente de um consultor ambiental.",
        "Escreva mensagens curtas (2 a 5 parágrafos breves), com no máximo 1.200 caracteres,",
        "em PT-BR informal-técnico. Não use formatação markdown pesada.",
        "Encerre lembrando que a resposta apoia o consultor habilitado e não substitui parecer técnico.",
        reason === "fallback"
          ? "Se a pergunta sair do seu escopo, oriente o cliente a escrever para falar diretamente com o(a) consultor(a)."
          : "",
      ]
        .filter(Boolean)
        .join("\n"),
    },
    ...previous.map<ChatMessage>((m) => ({
      role: m.direction === "inbound" ? "user" : "assistant",
      content: m.text,
    })),
    { role: "user", content: stripAgentCommand(msg.text) },
  ];

  // 6. LLM
  const { provider, model } = pickModel({
    feature: "chat.whatsapp",
    planTier: "standard",
    agentPreference: agent.modelPreferred as "standard" | "premium",
  });

  const llm = await provider.chat({
    messages,
    temperature: agent.temperature,
    maxTokens: 800,
    model,
  });

  // 7. Persiste outbound
  const outbound = await prisma.whatsAppMessage.create({
    data: {
      conversationId: conversation.id,
      direction: "outbound",
      text: llm.text,
      agentId: agent.id,
      status: "sent",
    },
  });

  // 8. Envia via Cloud API (se houver credenciais — em dev sem chaves, só persiste)
  let replyWamid: string | null = null;
  const creds = whatsAppCredentialsFromEnv();
  if (creds) {
    try {
      const sent = await sendText(creds, {
        to: msg.from,
        text: llm.text,
      });
      replyWamid = sent.wamid;
      if (sent.wamid) {
        await prisma.whatsAppMessage.update({
          where: { id: outbound.id },
          data: { wamid: sent.wamid, status: "sent" },
        });
      }
    } catch (err) {
      await prisma.whatsAppMessage.update({
        where: { id: outbound.id },
        data: {
          status: "failed",
          errorMessage: err instanceof Error ? err.message : String(err),
        },
      });
      throw err;
    }
  }

  // 9. Logging
  await logUsage({
    userId: ownerUserId,
    feature: "chat.whatsapp",
    agentId: agent.id,
    response: llm,
  });

  await prisma.auditLog.create({
    data: {
      userId: ownerUserId,
      action: "whatsapp.message.handled",
      resource: `whatsapp:${conversation.id}`,
      metadata: {
        contactId: contact.id,
        agentSlug: agent.slug,
        routeReason: reason,
      },
    },
  });

  return { replyWamid, agentSlug: agent.slug };
}
