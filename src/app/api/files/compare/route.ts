import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { compareDocuments } from "@/lib/files/analyze";
import { extractText } from "@/lib/files/extract";
import { getStorage } from "@/lib/files/storage";
import { attachCloudflareBindings } from "@/lib/cloudflare";

export const runtime = "edge";

const schema = z.object({
  baseId: z.string(),
  versionId: z.string(),
});

export async function POST(req: NextRequest) {
  await attachCloudflareBindings();
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "files.compare");
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Parâmetros inválidos.");

    const [base, version] = await Promise.all([
      prisma.uploadedFile.findFirst({
        where: { id: parsed.data.baseId, userId: user.id },
      }),
      prisma.uploadedFile.findFirst({
        where: { id: parsed.data.versionId, userId: user.id },
      }),
    ]);
    if (!base || !version) return fail(404, "Arquivo não encontrado.");

    const [bufA, bufB] = await Promise.all([
      getStorage().read(base.storagePath),
      getStorage().read(version.storagePath),
    ]);
    const textA = base.extractedText ?? (await extractText(base.name, base.mimeType, bufA));
    const textB = version.extractedText ?? (await extractText(version.name, version.mimeType, bufB));

    const result = await compareDocuments({
      userId: user.id,
      planTier: (user.plan?.modelTier as "standard" | "premium") ?? "standard",
      labelA: `v${base.version}`,
      textA,
      labelB: `v${version.version}`,
      textB,
    });

    return ok(result);
  } catch (e) {
    return handleError(e);
  }
}
