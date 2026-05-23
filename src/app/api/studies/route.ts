import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";

const schema = z.object({
  title: z.string().min(2).max(160),
  template: z.enum(["rapido", "rca", "rap", "eia_rima", "pca"]),
  projectData: z.record(z.unknown()).default({}),
});

export async function POST(req: NextRequest) {
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "studies.builder");
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Dados inválidos.");
    const study = await prisma.study.create({
      data: {
        userId: user.id,
        title: parsed.data.title,
        template: parsed.data.template,
        projectData: parsed.data.projectData as Prisma.InputJsonValue,
        status: "in_progress",
      },
    });
    return ok({ id: study.id });
  } catch (e) {
    return handleError(e);
  }
}

export async function GET() {
  try {
    const user = await requireUserAPI();
    const studies = await prisma.study.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
    });
    return ok({ studies });
  } catch (e) {
    return handleError(e);
  }
}
