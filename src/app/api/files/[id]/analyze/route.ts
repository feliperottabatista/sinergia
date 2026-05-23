import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { getStorage } from "@/lib/files/storage";
import { attachCloudflareBindings } from "@/lib/cloudflare";
import { extractText } from "@/lib/files/extract";
import { analyzeDocument } from "@/lib/files/analyze";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(_: Request, { params }: { params: { id: string } }) {
  try {
    await attachCloudflareBindings();
    const user = await requireUserAPI();
    ensureFeature(user, "files.analyze");

    const file = await prisma.uploadedFile.findFirst({
      where: { id: params.id, userId: user.id },
    });
    if (!file) return fail(404, "Arquivo não encontrado.");

    await prisma.uploadedFile.update({
      where: { id: file.id },
      data: { status: "extracting" },
    });

    const buf = await getStorage().read(file.storagePath);
    const text = file.extractedText ?? (await extractText(file.name, file.mimeType, buf));

    const analysis = await analyzeDocument({
      userId: user.id,
      planTier: (user.plan?.modelTier as "standard" | "premium") ?? "standard",
      text,
    });

    const updated = await prisma.uploadedFile.update({
      where: { id: file.id },
      data: {
        status: "analyzed",
        extractedText: text,
        summary: analysis.summary,
        criticalPoints: analysis.criticalPoints,
        checklist: analysis.checklist,
      },
    });

    return ok({ id: updated.id, summary: updated.summary });
  } catch (e) {
    await prisma.uploadedFile
      .update({ where: { id: params.id }, data: { status: "failed" } })
      .catch(() => {});
    return handleError(e);
  }
}
