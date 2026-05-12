import { Document, Packer, Paragraph, HeadingLevel, TextRun } from "docx";

export interface ExportableStudy {
  title: string;
  template: string;
  projectData: Record<string, unknown>;
  sections: { title: string; content: string }[];
}

export function exportMarkdown(study: ExportableStudy): string {
  const meta = Object.entries(study.projectData)
    .map(([k, v]) => `- **${k}**: ${formatValue(v)}`)
    .join("\n");

  return [
    `# ${study.title}`,
    "",
    `_Modelo: ${study.template}_`,
    "",
    "## Dados do empreendimento",
    meta || "_(sem dados)_",
    "",
    ...study.sections.flatMap((s) => [s.content, "", ""]),
    "---",
    "_Documento apoiado por IA. Revisão e responsabilidade técnica do consultor habilitado._",
  ].join("\n");
}

export async function exportDocx(study: ExportableStudy): Promise<Buffer> {
  const children: Paragraph[] = [
    new Paragraph({
      text: study.title,
      heading: HeadingLevel.TITLE,
    }),
    new Paragraph({
      children: [new TextRun({ text: `Modelo: ${study.template}`, italics: true })],
    }),
    new Paragraph({ text: " " }),
    new Paragraph({ text: "Dados do empreendimento", heading: HeadingLevel.HEADING_1 }),
    ...Object.entries(study.projectData).map(
      ([k, v]) =>
        new Paragraph({
          children: [
            new TextRun({ text: `${k}: `, bold: true }),
            new TextRun({ text: formatValue(v) }),
          ],
        }),
    ),
    new Paragraph({ text: " " }),
  ];

  for (const section of study.sections) {
    children.push(
      new Paragraph({ text: section.title, heading: HeadingLevel.HEADING_1 }),
    );
    for (const para of section.content.split(/\n{2,}/)) {
      if (para.trim().startsWith("#")) {
        children.push(
          new Paragraph({
            text: para.replace(/^#+\s*/, ""),
            heading: HeadingLevel.HEADING_2,
          }),
        );
      } else {
        children.push(new Paragraph({ text: para.trim() }));
      }
    }
  }

  children.push(
    new Paragraph({ text: " " }),
    new Paragraph({
      children: [
        new TextRun({
          text:
            "Documento apoiado por IA. Revisão e responsabilidade técnica do consultor habilitado.",
          italics: true,
        }),
      ],
    }),
  );

  const doc = new Document({ sections: [{ children }] });
  return Packer.toBuffer(doc);
}

function formatValue(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "string" || typeof v === "number") return String(v);
  return JSON.stringify(v);
}
