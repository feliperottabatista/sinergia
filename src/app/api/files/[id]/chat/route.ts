import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { pickModel } from "@/lib/ai/router";
import { logUsage } from "@/lib/ai/logger";
import { clampForLLM } from "@/lib/files/extract";

export const runtime = "edge";

const schema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(20000) }))
    .min(1),
});

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "files.analyze");

    const file = await prisma.uploadedFile.findFirst({
      where: { id: params.id, userId: user.id },
    });
    if (!file) return fail(404, "Arquivo não encontrado.");
    if (!file.extractedText) return fail(409, "Analise o documento antes de conversar sobre ele.");

    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Mensagens inválidas.");

    const { provider, model } = pickModel({
      feature: "file.chat",
      planTier: (user.plan?.modelTier as "standard" | "premium") ?? "standard",
    });

    const system = [
      "Você é um assistente que responde perguntas sobre um documento específico do usuário.",
      "Responda em português técnico, baseando-se APENAS no conteúdo fornecido.",
      "Se algo não estiver no documento, diga que não consta e sugira buscar a norma ou peça o trecho.",
      "",
      "=== CONTEÚDO DO DOCUMENTO ===",
      clampForLLM(file.extractedText, 16000),
    ].join("\n");

    const response = await provider.chat({
      messages: [{ role: "system", content: system }, ...parsed.data.messages],
      temperature: 0.2,
      maxTokens: 1200,
      model,
    });

    const last = parsed.data.messages[parsed.data.messages.length - 1];
    await prisma.fileMessage.create({
      data: { fileId: file.id, role: last.role, content: last.content },
    });
    await prisma.fileMessage.create({
      data: { fileId: file.id, role: "assistant", content: response.text },
    });
    await logUsage({ userId: user.id, feature: "file.chat", response });

    return ok({ text: response.text, model });
  } catch (e) {
    return handleError(e);
  }
}
