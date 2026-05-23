/**
 * Exportadores para Obsidian.
 *
 * O Obsidian aceita qualquer arquivo .md, mas atinge muito mais valor quando
 * a nota traz frontmatter YAML (Properties) — assim os campos viram metadados
 * pesquisáveis e Dataview consegue cruzar estudos por cliente, modelo, etc.
 *
 * Também exposto:
 *  - obsidianUri(vault, name): monta o link obsidian://new?vault=...&name=...
 *  - obsidianAdvancedUri(vault, payload): formato do plugin Advanced URI quando
 *    o usuário tiver instalado (envia o conteúdo na própria URL).
 */

export interface ObsidianFrontmatter {
  title: string;
  cliente?: string;
  modelo?: string;
  empreendimento?: string;
  municipio?: string;
  uf?: string;
  status?: string;
  tags?: string[];
  created?: string;
  source?: string;
  [key: string]: unknown;
}

export interface ObsidianStudy {
  title: string;
  template: string;
  projectData: Record<string, unknown>;
  sections: { title: string; content: string }[];
}

export function exportObsidianMarkdown(study: ObsidianStudy): string {
  const meta = study.projectData;
  const fm: ObsidianFrontmatter = {
    title: study.title,
    modelo: study.template,
    empreendimento: pickString(meta, ["empreendimento", "nome"]) ?? undefined,
    cliente: pickString(meta, ["cliente", "razao_social"]) ?? undefined,
    municipio: pickString(meta, ["municipio", "cidade"]) ?? undefined,
    uf: pickString(meta, ["uf", "estado"]) ?? undefined,
    status: pickString(meta, ["status"]) ?? "rascunho",
    tags: ["sinergia-ambiental", "estudo", study.template]
      .filter(Boolean)
      .map((t) => t.toLowerCase()),
    created: new Date().toISOString(),
    source: "Sinergia Ambiental",
  };

  const frontmatter = toYamlFrontmatter(fm);

  const meta_block = Object.entries(meta)
    .map(([k, v]) => `- **${humanize(k)}**: ${formatValue(v)}`)
    .join("\n");

  const sections = study.sections
    .map((s) => [`## ${s.title}`, "", s.content.trim()].join("\n"))
    .join("\n\n");

  return [
    frontmatter,
    "",
    `# ${study.title}`,
    "",
    `> Estudo apoiado por IA da Sinergia Ambiental. Revisão técnica obrigatória.`,
    "",
    "## Dados do empreendimento",
    "",
    meta_block || "_(sem dados cadastrados)_",
    "",
    sections,
    "",
    "---",
    `*Exportado em ${new Date().toLocaleDateString("pt-BR")} — Sinergia Ambiental.*`,
  ].join("\n");
}

export interface ObsidianUriOptions {
  vault: string;
  name: string;
  content?: string;
}

/**
 * Link obsidian://new — abre o Obsidian e cria a nota.
 * Atenção: URIs muito longas falham em alguns SOs; preferir o link de download
 * com botão "Salvar no Obsidian" + abrir o vault separadamente quando o
 * conteúdo for grande (> ~6.000 caracteres).
 */
export function obsidianNewUri(opts: ObsidianUriOptions): string {
  const params = new URLSearchParams();
  params.set("vault", opts.vault);
  params.set("name", opts.name);
  if (opts.content) params.set("content", opts.content);
  return `obsidian://new?${params.toString()}`;
}

/**
 * Link obsidian://advanced-uri (requer plugin Advanced URI). Suporta payload
 * maior, criação em pasta específica e abertura automática.
 */
export function obsidianAdvancedUri(opts: {
  vault: string;
  filepath: string; // ex: "Clientes/Construtora X/RAPP 2026.md"
  data: string;
  mode?: "new" | "overwrite" | "append";
}): string {
  const params = new URLSearchParams();
  params.set("vault", opts.vault);
  params.set("filepath", opts.filepath);
  params.set("data", opts.data);
  params.set("mode", opts.mode ?? "new");
  return `obsidian://advanced-uri?${params.toString()}`;
}

// ---------- internos ----------

function toYamlFrontmatter(fm: ObsidianFrontmatter): string {
  const lines = ["---"];
  for (const [k, v] of Object.entries(fm)) {
    if (v === undefined || v === null || v === "") continue;
    if (Array.isArray(v)) {
      lines.push(`${k}:`);
      for (const item of v) lines.push(`  - ${quoteYaml(String(item))}`);
    } else {
      lines.push(`${k}: ${quoteYaml(String(v))}`);
    }
  }
  lines.push("---");
  return lines.join("\n");
}

function quoteYaml(v: string): string {
  if (/[:#\-?@&*!|>'"%`{}\[\],]/.test(v) || /^\s|\s$/.test(v)) {
    return `"${v.replace(/"/g, '\\"')}"`;
  }
  return v;
}

function pickString(
  source: Record<string, unknown>,
  keys: string[],
): string | null {
  for (const k of keys) {
    const v = source[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return null;
}

function formatValue(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "string" || typeof v === "number") return String(v);
  return JSON.stringify(v);
}

function humanize(k: string): string {
  return k
    .replace(/_/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}
