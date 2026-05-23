// Extração de texto de PDF, DOCX, CSV e TXT.
//
// Estratégia de runtime:
//
//   - PDF: usa `unpdf` (extractText), que é puro JS e funciona tanto em Node
//          quanto em Cloudflare Workers/Pages. Substituiu o pdf-parse antigo.
//   - DOCX: usa `mammoth` (Node only — depende de Buffer/streams). Em Workers,
//           devolve uma mensagem clara que o usuário precisa converter manualmente
//           até termos um parser Workers-compatível.
//   - CSV: csv-parse (puro JS, funciona em todo lugar).
//   - TXT: leitura nativa.

import { parse as parseCsvSync } from "csv-parse/sync";

export async function extractText(
  filename: string,
  mimeType: string,
  buf: Buffer,
): Promise<string> {
  const ext = filename.toLowerCase().split(".").pop() ?? "";

  if (mimeType === "application/pdf" || ext === "pdf") {
    return extractPdf(buf);
  }

  if (
    mimeType.includes("officedocument.wordprocessingml.document") ||
    ext === "docx"
  ) {
    return extractDocx(buf);
  }

  if (mimeType === "text/csv" || ext === "csv") {
    const rows: string[][] = parseCsvSync(buf, {
      skip_empty_lines: true,
      relax_quotes: true,
      relax_column_count: true,
    });
    return rows.map((r) => r.join(" | ")).join("\n");
  }

  if (mimeType.startsWith("text/") || ext === "txt") {
    return cleanWhitespace(buf.toString("utf8"));
  }

  throw new Error(`Tipo de arquivo não suportado: ${mimeType || ext}`);
}

async function extractPdf(buf: Buffer): Promise<string> {
  // unpdf é o primeiro PDF parser que funciona em Workers — substitui o
  // pdf-parse antigo (que tentava carregar um PDF de teste no module init).
  const { extractText: unpdfExtract, getDocumentProxy } = await import("unpdf");
  const ab = buf.buffer.slice(
    buf.byteOffset,
    buf.byteOffset + buf.byteLength,
  ) as ArrayBuffer;
  const pdf = await getDocumentProxy(new Uint8Array(ab));
  const { text } = await unpdfExtract(pdf, { mergePages: true });
  return cleanWhitespace(Array.isArray(text) ? text.join("\n\n") : text);
}

async function extractDocx(buf: Buffer): Promise<string> {
  // mammoth depende de Buffer/streams do Node — no Workers, devolve um aviso
  // e o backend pode pedir reenvio do arquivo em PDF/TXT.
  const isEdgeRuntime =
    process.env.NEXT_RUNTIME === "edge" || process.env.CF_PAGES === "1";

  if (isEdgeRuntime) {
    return [
      "[Extração DOCX indisponível neste ambiente]",
      "",
      "O parser de DOCX (mammoth) ainda não roda no runtime do Cloudflare Workers.",
      "Converta o documento para PDF ou TXT e reenvie — a análise prossegue normalmente.",
    ].join("\n");
  }

  const mammoth = (await import("mammoth")) as {
    extractRawText: (input: { buffer: Buffer }) => Promise<{ value: string }>;
  };
  const out = await mammoth.extractRawText({ buffer: buf });
  return cleanWhitespace(out.value);
}

function cleanWhitespace(s: string): string {
  return s
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// Limita o tamanho do texto antes de enviar ao LLM.
export function clampForLLM(text: string, maxChars = 18000): string {
  if (text.length <= maxChars) return text;
  const head = text.slice(0, Math.floor(maxChars * 0.7));
  const tail = text.slice(-Math.floor(maxChars * 0.3));
  return `${head}\n\n[...corte de ${text.length - maxChars} caracteres...]\n\n${tail}`;
}
