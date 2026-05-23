import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { pickModel } from "@/lib/ai/router";
import { streamChat } from "@/lib/ai/stream";
import { logUsage } from "@/lib/ai/logger";
import type { ChatResponse } from "@/lib/ai/types";

export const runtime = "edge";

const schema = z.object({
  conversationId: z.string().optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(20000),
      }),
    )
    .min(1)
    .max(40),
});

export async function POST(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "agents.basic");

    const agent = await prisma.agent.findUnique({ where: { slug: params.slug } });
    if (!agent) return fail(404, "Agente não encontrado.");
    if (agent.isPremium) ensureFeature(user, "agents.senior");

    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Mensagens inválidas.");
    const { messages } = parsed.data;

    const { provider, model } = pickModel({
      feature: "chat.agent",
      planTier: (user.plan?.modelTier as "standard" | "premium") ?? "standard",
      agentPreference: agent.modelPreferred as "standard" | "premium",
    });

    const chatRequest = {
      model,
      temperature: agent.temperature,
      maxTokens: 1500,
      messages: [
        { role: "system" as const, content: agent.systemPrompt },
        ...messages,
      ],
    };

    // Persistência inicial — cria conversa e mensagem do usuário antes de
    // começar o streaming para que o cliente possa referenciar a conversa
    // mesmo se a conexão cair no meio.
    let convId = parsed.data.conversationId;
    if (!convId) {
      const title = messages[0]?.content.slice(0, 80) ?? "Nova conversa";
      const conv = await prisma.conversation.create({
        data: { userId: user.id, agentId: agent.id, title },
      });
      convId = conv.id;
    }
    const conversationId = convId;
    const last = messages[messages.length - 1];
    await prisma.message.create({
      data: { conversationId, role: last.role, content: last.content },
    });

    const wantsStream =
      new URL(req.url).searchParams.get("stream") === "1" ||
      req.headers.get("accept")?.includes("text/event-stream");

    if (wantsStream) {
      // SSE — entrega deltas em tempo real.
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const send = (event: string, data: unknown) => {
            controller.enqueue(
              encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
            );
          };

          send("meta", { conversationId, model, agentSlug: agent.slug });

          let assembled = "";
          let usage: ChatResponse | null = null;

          try {
            for await (const ev of streamChat(provider, chatRequest)) {
              if (ev.type === "text") {
                assembled += ev.text;
                send("delta", { text: ev.text });
              } else if (ev.type === "done") {
                usage = {
                  text: assembled,
                  model: ev.model,
                  provider: ev.provider,
                  inputTokens: ev.inputTokens,
                  outputTokens: ev.outputTokens,
                  cacheReadTokens: ev.cacheReadTokens,
                  cacheCreationTokens: ev.cacheCreationTokens,
                };
                send("done", {
                  inputTokens: ev.inputTokens,
                  outputTokens: ev.outputTokens,
                });
              }
            }

            // Pós-stream: persiste mensagem do assistente e contabiliza uso.
            if (assembled) {
              await prisma.message.create({
                data: {
                  conversationId,
                  role: "assistant",
                  content: assembled,
                  model,
                },
              });
              await prisma.conversation.update({
                where: { id: conversationId },
                data: { updatedAt: new Date() },
              });
              if (usage) {
                await logUsage({
                  userId: user.id,
                  feature: "chat.agent",
                  agentId: agent.id,
                  response: usage,
                });
              }
            }
          } catch (err) {
            send("error", {
              message: err instanceof Error ? err.message : "Falha no streaming.",
            });
          } finally {
            controller.close();
          }
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
          "X-Accel-Buffering": "no",
        },
      });
    }

    // Fallback síncrono (preserva clientes antigos).
    const response = await provider.chat(chatRequest);
    await prisma.message.create({
      data: { conversationId, role: "assistant", content: response.text, model },
    });
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });
    await logUsage({
      userId: user.id,
      feature: "chat.agent",
      agentId: agent.id,
      response,
    });

    return ok({ text: response.text, conversationId, model });
  } catch (e) {
    return handleError(e);
  }
}
