import { OpenAIProvider } from "./openai";
import { AnthropicProvider } from "./anthropic";
import { MockProvider } from "./mock";
import type { FeatureScope, LLMProvider } from "./types";

let cached: { providers: LLMProvider[]; primary: LLMProvider } | null = null;

function buildProviders() {
  const providers: LLMProvider[] = [];
  if (process.env.ANTHROPIC_API_KEY) {
    providers.push(new AnthropicProvider(process.env.ANTHROPIC_API_KEY));
  }
  if (process.env.OPENAI_API_KEY) {
    providers.push(new OpenAIProvider(process.env.OPENAI_API_KEY));
  }
  const mock = new MockProvider();
  providers.push(mock);
  return { providers, primary: providers[0] };
}

function bootstrap() {
  if (!cached) cached = buildProviders();
  return cached;
}

export function listProviders(): LLMProvider[] {
  return bootstrap().providers;
}

export function getProvider(name?: string): LLMProvider {
  const { providers, primary } = bootstrap();
  if (!name) return primary;
  return providers.find((p) => p.name === name) ?? primary;
}

// Seleciona o modelo conforme a feature, o tier do plano e a preferência do agente.
export function pickModel(opts: {
  feature: FeatureScope;
  planTier: "standard" | "premium";
  agentPreference?: "standard" | "premium";
}): { provider: LLMProvider; model: string } {
  const provider = getProvider();
  const wantPremium =
    opts.planTier === "premium" || opts.agentPreference === "premium";

  if (provider instanceof AnthropicProvider) {
    return { provider, model: wantPremium ? provider.premiumModel : provider.defaultModel };
  }
  if (provider instanceof OpenAIProvider) {
    return { provider, model: wantPremium ? provider.premiumModel : provider.defaultModel };
  }
  return { provider, model: provider.defaultModel };
}
