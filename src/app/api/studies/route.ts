import { NextRequest } from "next/server";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import {
  clickUpCredentialsFromEnv,
  createClickUpTask,
} from "@/lib/clickup/client";

export const runtime = "edge";
export const dynamic = "force-dynamic";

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

    // Integração ClickUp — falha silenciosa para não travar a criação.
    const cu = clickUpCredentialsFromEnv();
    if (cu) {
      try {
        const task = await createClickUpTask(cu, {
          title: study.title,
          template: study.template,
          projectData: parsed.data.projectData,
          dueDays: 14,
        });
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: "study.clickup.created",
            resource: `study:${study.id}`,
            metadata: { taskId: task.id, url: task.url },
          },
        });
      } catch (err) {
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: "study.clickup.failed",
            resource: `study:${study.id}`,
            metadata: {
              error: err instanceof Error ? err.message : String(err),
            },
          },
        });
      }
    }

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
