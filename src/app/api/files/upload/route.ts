import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { getStorage, MAX_UPLOAD_BYTES, SUPPORTED_MIME } from "@/lib/files/storage";
import { attachCloudflareBindings } from "@/lib/cloudflare";
import { audit } from "@/lib/ai/logger";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    await attachCloudflareBindings();
    const user = await requireUserAPI();
    ensureFeature(user, "files.analyze");

    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return fail(400, "Nenhum arquivo enviado.");
    if (file.size > MAX_UPLOAD_BYTES) return fail(413, "Arquivo maior que 25 MB.");
    if (file.type && !SUPPORTED_MIME.has(file.type) && !/(\.pdf|\.docx|\.csv|\.txt)$/i.test(file.name)) {
      return fail(415, `Tipo não suportado: ${file.type || file.name}`);
    }

    const parentFileId = form.get("parentFileId");
    const parent =
      typeof parentFileId === "string" && parentFileId.length > 0
        ? await prisma.uploadedFile.findFirst({
            where: { id: parentFileId, userId: user.id },
          })
        : null;
    if (parentFileId && !parent) return fail(404, "Arquivo base não encontrado.");

    const buf = Buffer.from(await file.arrayBuffer());
    const { storagePath } = await getStorage().put(user.id, file.name, buf);

    const created = await prisma.uploadedFile.create({
      data: {
        userId: user.id,
        name: file.name,
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        storagePath,
        parentFileId: parent?.id ?? null,
        version: parent ? parent.version + 1 : 1,
      },
    });

    await audit(user.id, "file.upload", `file:${created.id}`, {
      size: file.size,
      type: file.type,
    });

    return ok({ id: created.id, version: created.version });
  } catch (e) {
    return handleError(e);
  }
}
