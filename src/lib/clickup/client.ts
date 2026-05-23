/**
 * ClickUp — quando um estudo é criado, abre uma task no list configurado
 * com o checklist padrão do modelo.
 *
 * Setup:
 *   1. Em ClickUp → Settings → Apps → Generate API token pessoal (CLICKUP_TOKEN).
 *   2. Pegar o ID da list onde os estudos viram tasks (CLICKUP_LIST_ID).
 *      A URL da list tem formato https://app.clickup.com/.../l/<list_id>.
 *
 * O envio é feito automaticamente em POST /api/studies — mas falha silenciosa
 * caso as credenciais não estejam configuradas, sem travar o fluxo.
 */

interface ClickUpCredentials {
  token: string;
  listId: string;
}

export function clickUpCredentialsFromEnv(): ClickUpCredentials | null {
  const token = process.env.CLICKUP_TOKEN;
  const listId = process.env.CLICKUP_LIST_ID;
  if (!token || !listId) return null;
  return { token, listId };
}

export interface CreateStudyTaskInput {
  title: string;
  template: string;
  projectData: Record<string, unknown>;
  defaultChecklist?: string[];
  dueDays?: number;
}

export async function createClickUpTask(
  creds: ClickUpCredentials,
  study: CreateStudyTaskInput,
): Promise<{ id: string; url: string }> {
  const description = buildDescription(study);

  // 1. Cria a task
  const res = await fetch(
    `https://api.clickup.com/api/v2/list/${creds.listId}/task`,
    {
      method: "POST",
      headers: {
        Authorization: creds.token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: `[${study.template.toUpperCase()}] ${study.title}`,
        description,
        priority: 3,
        due_date: study.dueDays
          ? Date.now() + study.dueDays * 24 * 3600 * 1000
          : undefined,
        tags: ["sinergia-ambiental", study.template],
      }),
    },
  );
  if (!res.ok) {
    const raw = await res.text();
    throw new Error(`ClickUp API ${res.status}: ${raw}`);
  }
  const task = (await res.json()) as { id: string; url: string };

  // 2. Cria checklist (se houver)
  const items = study.defaultChecklist ?? defaultChecklistFor(study.template);
  if (items.length > 0) {
    const checklist = await fetch(
      `https://api.clickup.com/api/v2/task/${task.id}/checklist`,
      {
        method: "POST",
        headers: {
          Authorization: creds.token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: "Checklist técnico" }),
      },
    );
    if (checklist.ok) {
      const cl = (await checklist.json()) as { checklist: { id: string } };
      for (const it of items) {
        await fetch(
          `https://api.clickup.com/api/v2/checklist/${cl.checklist.id}/checklist_item`,
          {
            method: "POST",
            headers: {
              Authorization: creds.token,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: it }),
          },
        );
      }
    }
  }

  return { id: task.id, url: task.url };
}

function buildDescription(study: CreateStudyTaskInput): string {
  const lines = [
    `**Modelo:** ${study.template}`,
    "",
    "**Dados do empreendimento:**",
    ...Object.entries(study.projectData).map(
      ([k, v]) => `- ${humanize(k)}: ${formatValue(v)}`,
    ),
    "",
    "_Task criada automaticamente pela Sinergia Ambiental. Atualizar conforme o estudo evolui._",
  ];
  return lines.join("\n");
}

function defaultChecklistFor(template: string): string[] {
  const base = [
    "Levantamento documental do empreendimento",
    "Coleta de dados em campo",
    "Cruzamento com legislação aplicável",
    "Redação do estudo na plataforma",
    "Revisão técnica e responsabilização (TRT)",
    "Protocolo no órgão competente",
  ];
  if (template === "rapp") {
    return [
      "Conferir CTF/IBAMA atualizado",
      "Compilar dados ambientais do exercício",
      "Preencher RAPP no CTFAPP",
      "Anexar comprovantes",
      "Protocolar até 31 de março",
    ];
  }
  if (template === "pgrs") {
    return [
      "Inventariar resíduos por classe (ABNT NBR 10.004)",
      "Mapear acondicionamento e transporte",
      "Identificar destinação final licenciada",
      "Definir indicadores e plano de monitoramento",
      "Treinamento da equipe operacional",
    ];
  }
  return base;
}

function humanize(k: string): string {
  return k.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}

function formatValue(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "string" || typeof v === "number") return String(v);
  return JSON.stringify(v);
}
