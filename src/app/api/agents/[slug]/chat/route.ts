import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { pickModel } from "@/lib/ai/router";
import { logUsage } from "@/lib/ai/logger";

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

    const response = await provider.chat({
      model,
      temperature: agent.temperature,
      maxTokens: 1500,
      messages: [
        { role: "system", content: agent.systemPrompt },
        ...messages,
      ],
    });

    // Persiste a conversa
    let convId = parsed.data.conversationId;
    if (!convId) {
      const title = messages[0]?.content.slice(0, 80) ?? "Nova conversa";
      const conv = await prisma.conversation.create({
        data: { userId: user.id, agentId: agent.id, title },
      });
      convId = conv.id;
    }
    const last = messages[messages.length - 1];
    await prisma.message.create({
      data: { conversationId: convId, role: last.role, content: last.content },
    });
    await prisma.message.create({
      data: { conversationId: convId, role: "assistant", content: response.text, model },
    });
    await prisma.conversation.update({
      where: { id: convId },
      data: { updatedAt: new Date() },
    });

    await logUsage({
      userId: user.id,
      feature: "chat.agent",
      agentId: agent.id,
      response,
    });

    return ok({ text: response.text, conversationId: convId, model });
  } catch (e) {
    return handleError(e);
  }
}
