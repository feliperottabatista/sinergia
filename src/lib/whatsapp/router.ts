import type { Agent } from "@prisma/client";

/**
 * Classificador de agentes para mensagens recebidas do WhatsApp.
 *
 * Estratégia em camadas:
 *
 *   1. Se o contato tem um defaultAgentId configurado, ele responde — exceto
 *      quando a mensagem contém um comando explícito "/agente <slug>".
 *
 *   2. Comandos explícitos: o cliente pode escolher manualmente o agente
 *      enviando "/agente legislacao-ambiental ...".
 *
 *   3. Fallback heurístico por palavras-chave por área. Rápido, determinístico,
 *      sem custo de LLM. Quando ambíguo, usa o Agente Geral Ambiental.
 *
 * O classificador heurístico é intencionalmente conservador: a meta é cair no
 * agente Geral quando há dúvida, em vez de errar para um agente especialista.
 */

interface RouteResult {
  agent: Agent;
  reason: "command" | "default" | "heuristic" | "fallback";
}

const KEYWORDS: { slug: string; words: RegExp[] }[] = [
  {
    slug: "legislacao-ambiental",
    words: [
      /\bconama\b/i,
      /\bibama\b/i,
      /\blei\b/i,
      /\bresolu(ç|c)(ã|a)o\b/i,
      /\binstrucao\s*normativa\b/i,
      /\blicen(ç|c)a(s)?\b/i,
      /\bcompet(ê|e)ncia\b/i,
    ],
  },
  {
    slug: "meio-fisico-hidrico",
    words: [
      /\bgeologia\b/i,
      /\bhidrologia\b/i,
      /\baqu(í|i)fero\b/i,
      /\boutorga\b/i,
      /\brecursos\s+h(í|i)dricos\b/i,
      /\bsolo\b/i,
      /\bbacia\b/i,
    ],
  },
  {
    slug: "vegetacao-florestas",
    words: [
      /\bvegeta(ç|c)(ã|a)o\b/i,
      /\bflorestal\b/i,
      /\bcar\b/i,
      /\bapp\b/i,
      /\breserva\s+legal\b/i,
      /\binvent(á|a)rio\s+flor/i,
      /\bsupress(ã|a)o\b/i,
    ],
  },
  {
    slug: "fauna",
    words: [
      /\bfauna\b/i,
      /\bsisbio\b/i,
      /\bavifauna\b/i,
      /\bherpetofauna\b/i,
      /\bictiofauna\b/i,
      /\bmastofauna\b/i,
      /\besp(é|e)cies\s+amea(ç|c)adas\b/i,
    ],
  },
  {
    slug: "iso-14000",
    words: [
      /\biso\s*14001\b/i,
      /\biso\s*14000\b/i,
      /\bsga\b/i,
      /\bsistema\s+de\s+gest(ã|a)o\s+ambient/i,
      /\baspectos\s+e\s+impactos\b/i,
      /\bauditoria\s+ambiental\b/i,
    ],
  },
  {
    slug: "efluentes",
    words: [
      /\befluente(s)?\b/i,
      /\beta(e|s)?\b/i,
      /\bdbo\b/i,
      /\bdqo\b/i,
      /\bsaneamento\b/i,
      /\blan(ç|c)amento\s+em\s+corpo/i,
      /\bconama\s*430\b/i,
    ],
  },
  {
    slug: "gis-geoprocessamento",
    words: [
      /\bgis\b/i,
      /\bqgis\b/i,
      /\bshapefile\b/i,
      /\bgeoprocessamento\b/i,
      /\bsig\b/i,
      /\bsensoriamento\s+remoto\b/i,
      /\bsiscom\b/i,
    ],
  },
  {
    slug: "negocios-consultoria",
    words: [
      /\bproposta\s+comercial\b/i,
      /\bor(ç|c)amento\b/i,
      /\bprecifica(ç|c)(ã|a)o\b/i,
      /\bart\b/i,
      /\banota(ç|c)(ã|a)o\s+t(é|e)cnica\b/i,
      /\bcliente\b/i,
    ],
  },
];

const COMMAND_RE = /^\s*\/agente\s+([a-z0-9-]+)\s*([\s\S]*)$/i;

export interface ResolveRouteInput {
  message: string;
  contactDefaultAgentId?: string | null;
  agents: Agent[];
}

export function resolveAgent(input: ResolveRouteInput): RouteResult {
  const { message, contactDefaultAgentId, agents } = input;
  const bySlug = (slug: string) =>
    agents.find((a) => a.slug === slug && a.isActive);

  const command = COMMAND_RE.exec(message);
  if (command) {
    const slug = command[1].toLowerCase();
    const agent = bySlug(slug);
    if (agent) return { agent, reason: "command" };
  }

  if (contactDefaultAgentId) {
    const agent = agents.find(
      (a) => a.id === contactDefaultAgentId && a.isActive,
    );
    if (agent) return { agent, reason: "default" };
  }

  const scores = new Map<string, number>();
  for (const k of KEYWORDS) {
    let s = 0;
    for (const re of k.words) {
      if (re.test(message)) s += 1;
    }
    if (s > 0) scores.set(k.slug, s);
  }

  if (scores.size > 0) {
    const [bestSlug] = [...scores.entries()].sort((a, b) => b[1] - a[1])[0];
    const agent = bySlug(bestSlug);
    if (agent) return { agent, reason: "heuristic" };
  }

  const fallback = bySlug("geral-ambiental") ?? agents.find((a) => a.isActive);
  if (!fallback) {
    throw new Error("Nenhum agente ativo disponível para roteamento.");
  }
  return { agent: fallback, reason: "fallback" };
}

/**
 * Remove o prefixo "/agente <slug>" da mensagem antes de mandar pro LLM,
 * para que o agente não veja o comando interno.
 */
export function stripAgentCommand(message: string): string {
  const m = COMMAND_RE.exec(message);
  if (!m) return message;
  return (m[2] ?? "").trim();
}
