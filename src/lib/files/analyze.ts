import { pickModel } from "../ai/router";
import { logUsage } from "../ai/logger";
import { clampForLLM } from "./extract";

const ANALYSIS_SYSTEM = [
  "Você é um analista de documentos técnicos da área ambiental.",
  "Receberá o texto extraído de um documento (norma, parecer, relatório, contrato ou estudo).",
  "Responda SEMPRE em JSON válido com a estrutura solicitada, sem markdown, sem comentários, sem texto fora do JSON.",
  "Use português do Brasil técnico e objetivo. Quando não souber, escreva null.",
].join("\n");

export interface DocumentAnalysis {
  summary: string;
  criticalPoints: { topic: string; risk: "alto" | "medio" | "baixo"; rationale: string }[];
  checklist: { item: string; required: boolean; reference?: string }[];
}

export async function analyzeDocument(opts: {
  userId: string;
  planTier: "standard" | "premium";
  text: string;
}): Promise<DocumentAnalysis> {
  const { provider, model } = pickModel({
    feature: "file.summary",
    planTier: opts.planTier,
  });

  const userMsg = [
    "Analise o documento abaixo e retorne JSON com a estrutura:",
    `{
  "summary": "resumo executivo em até 8 linhas",
  "criticalPoints": [{"topic":"...","risk":"alto|medio|baixo","rationale":"..."}],
  "checklist": [{"item":"...","required":true,"reference":"opcional, ex.: CONAMA 357/05 art. 24"}]
}`,
    "Inclua de 4 a 10 pontos críticos e de 6 a 15 itens de checklist.",
    "",
    "TEXTO DO DOCUMENTO:",
    clampForLLM(opts.text),
  ].join("\n");

  const response = await provider.chat({
    messages: [
      { role: "system", content: ANALYSIS_SYSTEM },
      { role: "user", content: userMsg },
    ],
    temperature: 0.2,
    maxTokens: 1500,
    model,
  });

  await logUsage({ userId: opts.userId, feature: "file.summary", response });

  return parseJSONOrFallback(response.text, opts.text);
}

export async function compareDocuments(opts: {
  userId: string;
  planTier: "standard" | "premium";
  textA: string;
  labelA: string;
  textB: string;
  labelB: string;
}): Promise<{ summary: string; differences: { topic: string; before: string; after: string; impact: string }[] }> {
  const { provider, model } = pickModel({ feature: "file.compare", planTier: opts.planTier });

  const userMsg = [
    `Compare as duas versões de documento e retorne JSON:`,
    `{
  "summary": "resumo das principais diferenças",
  "differences": [{"topic":"...","before":"...","after":"...","impact":"..."}]
}`,
    "",
    `=== VERSÃO A (${opts.labelA}) ===`,
    clampForLLM(opts.textA, 9000),
    "",
    `=== VERSÃO B (${opts.labelB}) ===`,
    clampForLLM(opts.textB, 9000),
  ].join("\n");

  const response = await provider.chat({
    messages: [
      { role: "system", content: ANALYSIS_SYSTEM },
      { role: "user", content: userMsg },
    ],
    temperature: 0.2,
    maxTokens: 1800,
    model,
  });

  await logUsage({ userId: opts.userId, feature: "file.compare", response });

  try {
    return JSON.parse(stripFences(response.text));
  } catch {
    return {
      summary: response.text.slice(0, 800),
      differences: [],
    };
  }
}

function stripFences(s: string): string {
  return s.trim().replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
}

function parseJSONOrFallback(raw: string, fullText: string): DocumentAnalysis {
  try {
    const parsed = JSON.parse(stripFences(raw));
    return {
      summary: String(parsed.summary ?? "").trim() || fullText.slice(0, 600),
      criticalPoints: Array.isArray(parsed.criticalPoints) ? parsed.criticalPoints : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
    };
  } catch {
    return {
      summary: raw.slice(0, 800) || fullText.slice(0, 600),
      criticalPoints: [],
      checklist: [],
    };
  }
}
