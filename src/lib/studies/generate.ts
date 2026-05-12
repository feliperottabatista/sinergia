import { pickModel } from "../ai/router";
import { logUsage } from "../ai/logger";
import { findTemplate } from "./templates";

export async function generateSection(opts: {
  userId: string;
  planTier: "standard" | "premium";
  template: string;
  sectionKey: string;
  projectData: Record<string, unknown>;
  extraInstructions?: string;
}): Promise<{ title: string; content: string }> {
  const template = findTemplate(opts.template);
  if (!template) throw new Error(`Template inválido: ${opts.template}`);
  const section = template.sections.find((s) => s.key === opts.sectionKey);
  if (!section) throw new Error(`Seção inválida: ${opts.sectionKey}`);

  const { provider, model } = pickModel({
    feature: "study.section",
    planTier: opts.planTier,
  });

  const system = [
    "Você redige seções de estudos ambientais brasileiros.",
    "Use linguagem técnica em português do Brasil, parágrafos objetivos e referência a normas federais aplicáveis quando pertinente.",
    "NÃO invente dados primários (vazões, espécies, dados censitários): se faltar, marque com [DADO A SER LEVANTADO] e explique o que precisa ser coletado.",
    "Não substitui o consultor responsável; sempre que a seção exigir vistoria, indique a necessidade explicitamente.",
  ].join("\n");

  const user = [
    `Modelo do estudo: ${template.title}`,
    `Seção a redigir: ${section.title}`,
    `Orientação: ${section.hint}`,
    "",
    "Dados estruturados do empreendimento:",
    "```json",
    JSON.stringify(opts.projectData, null, 2),
    "```",
    "",
    opts.extraInstructions
      ? `Instruções adicionais do consultor: ${opts.extraInstructions}`
      : "",
    "",
    "Produza a seção em markdown, começando com um cabeçalho de nível 2 contendo o título da seção.",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await provider.chat({
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    temperature: 0.35,
    maxTokens: 1800,
    model,
  });

  await logUsage({ userId: opts.userId, feature: "study.section", response });

  return { title: section.title, content: response.text.trim() };
}
