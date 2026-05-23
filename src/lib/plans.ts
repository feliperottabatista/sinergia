// Definição de planos e gating de features.
// É a fonte da verdade para limites e permissões — também usada pelo seed.

export type FeatureKey =
  | "agents.basic"
  | "agents.senior"
  | "files.analyze"
  | "files.compare"
  | "studies.builder"
  | "library.search"
  | "library.semantic"
  | "integrations.obsidian"
  | "integrations.whatsapp"
  | "models.premium"
  | "team.multi";

export interface PlanSpec {
  slug: "essencial" | "profissional" | "escala";
  name: string;
  priceCents: number;
  currency: "BRL";
  description: string;
  features: Record<FeatureKey, boolean>;
  monthlyTokens: number;
  modelTier: "standard" | "premium";
}

export const PLANS: PlanSpec[] = [
  {
    slug: "essencial",
    name: "Essencial",
    priceCents: 7900,
    currency: "BRL",
    description:
      "Acesso completo ao catálogo de agentes especialistas para apoio do dia a dia do consultor.",
    features: {
      "agents.basic": true,
      "agents.senior": false,
      "files.analyze": false,
      "files.compare": false,
      "studies.builder": false,
      "library.search": true,
      "library.semantic": false,
      "integrations.obsidian": false,
      "integrations.whatsapp": false,
      "models.premium": false,
      "team.multi": false,
    },
    monthlyTokens: 250_000,
    modelTier: "standard",
  },
  {
    slug: "profissional",
    name: "Profissional",
    priceCents: 19900,
    currency: "BRL",
    description:
      "Agentes especialistas + ferramenta de análise de arquivos com checklist, sumarização e chat contextual.",
    features: {
      "agents.basic": true,
      "agents.senior": false,
      "files.analyze": true,
      "files.compare": true,
      "studies.builder": false,
      "library.search": true,
      "library.semantic": false,
      "integrations.obsidian": true,
      "integrations.whatsapp": false,
      "models.premium": false,
      "team.multi": false,
    },
    monthlyTokens: 1_000_000,
    modelTier: "standard",
  },
  {
    slug: "escala",
    name: "Escala",
    priceCents: 49900,
    currency: "BRL",
    description:
      "Tudo do Profissional + construtor de estudos ambientais, agente Consultor Sênior e modelo de LLM premium.",
    features: {
      "agents.basic": true,
      "agents.senior": true,
      "files.analyze": true,
      "files.compare": true,
      "studies.builder": true,
      "library.search": true,
      "library.semantic": true,
      "integrations.obsidian": true,
      "integrations.whatsapp": true,
      "models.premium": true,
      "team.multi": true,
    },
    monthlyTokens: 5_000_000,
    modelTier: "premium",
  },
];

export function findPlanBySlug(slug: string): PlanSpec | undefined {
  return PLANS.find((p) => p.slug === slug);
}

export function planHasFeature(
  features: Record<string, boolean> | null | undefined,
  feature: FeatureKey,
): boolean {
  if (!features) return false;
  return Boolean(features[feature]);
}

export const FEATURE_LABELS: Record<FeatureKey, string> = {
  "agents.basic": "Agentes especialistas",
  "agents.senior": "Agente Consultor Sênior",
  "files.analyze": "Análise de arquivos",
  "files.compare": "Comparação entre versões",
  "studies.builder": "Construtor de estudos ambientais",
  "library.search": "Biblioteca técnica",
  "library.semantic": "Busca semântica na biblioteca",
  "integrations.obsidian": "Exportar para Obsidian",
  "integrations.whatsapp": "Atendimento via WhatsApp",
  "models.premium": "Modelo LLM premium",
  "team.multi": "Multiusuário",
};

export function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}
