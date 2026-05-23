import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { ensureFeature, requireUserAPI } from "@/lib/session";
import { fail, handleError } from "@/lib/api";
import { exportDocx, exportMarkdown } from "@/lib/studies/export";
import { exportObsidianMarkdown } from "@/lib/obsidian/export";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await requireUserAPI();
    ensureFeature(user, "studies.builder");
    const study = await prisma.study.findFirst({
      where: { id: params.id, userId: user.id },
      include: { sections: { orderBy: { order: "asc" } } },
    });
    if (!study) return fail(404, "Estudo não encontrado.");

    const format = new URL(req.url).searchParams.get("format") ?? "md";
    const payload = {
      title: study.title,
      template: study.template,
      projectData: study.projectData as Record<string, unknown>,
      sections: study.sections.map((s) => ({ title: s.title, content: s.content })),
    };

    if (format === "docx") {
      const buf = await exportDocx(payload);
      // TS 5.6 endureceu BufferSource para exigir ArrayBuffer (não ArrayBufferLike).
      // Copiamos para um Uint8Array novo com backing-store ArrayBuffer.
      const bytes = new Uint8Array(buf.byteLength);
      bytes.set(buf);
      return new Response(bytes, {
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "Content-Disposition": `attachment; filename="${slug(study.title)}.docx"`,
        },
      });
    }

    if (format === "obsidian") {
      const md = exportObsidianMarkdown(payload);
      return new Response(md, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": `attachment; filename="${slug(study.title)}.obsidian.md"`,
        },
      });
    }

    const md = exportMarkdown(payload);
    return new Response(md, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Disposition": `attachment; filename="${slug(study.title)}.md"`,
      },
    });
  } catch (e) {
    return handleError(e);
  }
}

function slug(s: string): string {
  return (
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
      .slice(0, 60) || "estudo"
  );
}
