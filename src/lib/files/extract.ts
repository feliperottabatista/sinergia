// Extração de texto de PDF, DOCX, CSV e TXT.
// Os pacotes pdf-parse e mammoth são CommonJS — usamos require em runtime
// para evitar problemas de import com ESM.

import { parse as parseCsvSync } from "csv-parse/sync";

export async function extractText(filename: string, mimeType: string, buf: Buffer): Promise<string> {
  const ext = filename.toLowerCase().split(".").pop() ?? "";

  if (mimeType === "application/pdf" || ext === "pdf") {
    // Importa o arquivo interno de pdf-parse para evitar o teste de leitura
    // que o index.js tenta executar quando require.main === module.
    // @ts-expect-error — pdf-parse não publica tipos para o submódulo interno.
    const mod = await import("pdf-parse/lib/pdf-parse.js");
    const pdfParse = mod.default as (b: Buffer) => Promise<{ text: string }>;
    const out = await pdfParse(buf);
    return cleanWhitespace(out.text);
  }

  if (
    mimeType.includes("officedocument.wordprocessingml.document") ||
    ext === "docx"
  ) {
    const mammoth = (await import("mammoth")) as {
      extractRawText: (input: { buffer: Buffer }) => Promise<{ value: string }>;
    };
    const out = await mammoth.extractRawText({ buffer: buf });
    return cleanWhitespace(out.value);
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
