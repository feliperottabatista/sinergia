import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { generateSection } from "@/lib/studies/generate";

export const runtime = "edge";

const genSchema = z.object({
  sectionKey: z.string(),
  extraInstructions: z.string().optional(),
});

const saveSchema = z.object({
  sectionKey: z.string(),
  title: z.string(),
  content: z.string(),
});

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "studies.builder");
    const study = await prisma.study.findFirst({
      where: { id: params.id, userId: user.id },
    });
    if (!study) return fail(404, "Estudo não encontrado.");
    const parsed = genSchema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Parâmetros inválidos.");

    const result = await generateSection({
      userId: user.id,
      planTier: (user.plan?.modelTier as "standard" | "premium") ?? "standard",
      template: study.template,
      sectionKey: parsed.data.sectionKey,
      projectData: study.projectData as Record<string, unknown>,
      extraInstructions: parsed.data.extraInstructions,
    });

    await prisma.studySection.upsert({
      where: { studyId_key: { studyId: study.id, key: parsed.data.sectionKey } },
      create: {
        studyId: study.id,
        key: parsed.data.sectionKey,
        title: result.title,
        content: result.content,
      },
      update: { title: result.title, content: result.content },
    });

    return ok(result);
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "studies.builder");
    const study = await prisma.study.findFirst({
      where: { id: params.id, userId: user.id },
    });
    if (!study) return fail(404, "Estudo não encontrado.");

    const parsed = saveSchema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Dados inválidos.");

    await prisma.studySection.upsert({
      where: { studyId_key: { studyId: study.id, key: parsed.data.sectionKey } },
      create: {
        studyId: study.id,
        key: parsed.data.sectionKey,
        title: parsed.data.title,
        content: parsed.data.content,
      },
      update: { title: parsed.data.title, content: parsed.data.content },
    });

    await prisma.study.update({
      where: { id: study.id },
      data: { updatedAt: new Date() },
    });

    return ok({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
