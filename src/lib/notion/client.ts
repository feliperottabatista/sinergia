/**
 * Notion — push de estudos como páginas no workspace do consultor.
 *
 * Setup:
 *   1. Criar uma integration interna em https://www.notion.so/my-integrations
 *      e copiar o token (NOTION_TOKEN, formato `secret_...` ou `ntn_...`).
 *   2. Compartilhar uma página/database raiz com a integration. O ID dessa
 *      página vai em NOTION_PARENT_PAGE_ID (32 caracteres, sem hífens).
 *   3. Variáveis ficam expostas como secrets no Cloudflare Pages.
 *
 * O envio é feito após a exportação do estudo (ver hook em
 * /api/studies/[id]/export).
 */

interface NotionCredentials {
  token: string;
  parentPageId: string;
}

export function notionCredentialsFromEnv(): NotionCredentials | null {
  const token = process.env.NOTION_TOKEN;
  const parentPageId = process.env.NOTION_PARENT_PAGE_ID;
  if (!token || !parentPageId) return null;
  return { token, parentPageId: parentPageId.replace(/-/g, "") };
}

interface CreateStudyPageInput {
  title: string;
  template: string;
  projectData: Record<string, unknown>;
  sections: { title: string; content: string }[];
}

export async function createNotionStudyPage(
  creds: NotionCredentials,
  study: CreateStudyPageInput,
): Promise<{ id: string; url: string }> {
  const body = {
    parent: { type: "page_id" as const, page_id: creds.parentPageId },
    properties: {
      title: {
        title: [{ type: "text" as const, text: { content: study.title } }],
      },
    },
    children: buildBlocks(study),
  };

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${creds.token}`,
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const raw = await res.text();
    throw new Error(`Notion API ${res.status}: ${raw}`);
  }

  const data = (await res.json()) as { id: string; url: string };
  return { id: data.id, url: data.url };
}

function buildBlocks(study: CreateStudyPageInput) {
  const blocks: unknown[] = [
    paragraph(
      `Estudo apoiado por IA da Sinergia Ambiental. Revisão técnica obrigatória via TRT.`,
      { italic: true },
    ),
    heading2("Dados do empreendimento"),
    ...Object.entries(study.projectData).map(([k, v]) =>
      bullet(`${humanize(k)}: ${formatValue(v)}`),
    ),
  ];

  for (const section of study.sections) {
    blocks.push(heading2(section.title));
    for (const para of section.content.split(/\n{2,}/).filter(Boolean)) {
      // Notion limita rich_text content a 2000 chars por chunk; cortamos por segurança.
      const chunks = chunkString(para.trim(), 1900);
      for (const c of chunks) blocks.push(paragraph(c));
    }
  }

  blocks.push(
    paragraph(
      `Modelo: ${study.template} · Exportado em ${new Date().toLocaleString("pt-BR")}.`,
      { italic: true },
    ),
  );
  // Notion aceita até 100 blocos por request — assumimos que estudos cabem.
  return blocks.slice(0, 100);
}

function paragraph(text: string, opts: { italic?: boolean } = {}) {
  return {
    object: "block",
    type: "paragraph",
    paragraph: {
      rich_text: [
        {
          type: "text",
          text: { content: text },
          annotations: { italic: !!opts.italic },
        },
      ],
    },
  };
}

function heading2(text: string) {
  return {
    object: "block",
    type: "heading_2",
    heading_2: {
      rich_text: [{ type: "text", text: { content: text } }],
    },
  };
}

function bullet(text: string) {
  return {
    object: "block",
    type: "bulleted_list_item",
    bulleted_list_item: {
      rich_text: [{ type: "text", text: { content: text } }],
    },
  };
}

function chunkString(s: string, n: number): string[] {
  if (s.length <= n) return [s];
  const out: string[] = [];
  for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n));
  return out;
}

function humanize(k: string): string {
  return k.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}

function formatValue(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "string" || typeof v === "number") return String(v);
  return JSON.stringify(v);
}
