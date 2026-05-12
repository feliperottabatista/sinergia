import type { ChatRequest, ChatResponse, LLMProvider } from "./types";

// Provider local sem chamadas externas — útil para rodar o app sem chaves.
// Gera uma resposta plausível com base no system prompt e na última pergunta.
export class MockProvider implements LLMProvider {
  name = "mock";
  defaultModel = "mock-1";

  async chat(req: ChatRequest): Promise<ChatResponse> {
    const system = req.messages.find((m) => m.role === "system")?.content ?? "";
    const lastUser =
      [...req.messages].reverse().find((m) => m.role === "user")?.content ?? "";

    const persona = system.split(".")[0]?.trim() || "Assistente técnico";
    const question = lastUser.trim().slice(0, 400);

    const text = [
      `**[Resposta de demonstração — modo offline]**`,
      ``,
      `Persona detectada: ${persona}.`,
      ``,
      `Para responder à pergunta:`,
      `> ${question || "(sem conteúdo)"}`,
      ``,
      `Recomendo a seguinte estrutura:`,
      `1. Reformular a pergunta separando fatos e premissas.`,
      `2. Identificar a norma ou metodologia aplicável.`,
      `3. Listar dados que ainda precisam ser coletados.`,
      `4. Indicar o próximo passo prático do consultor.`,
      ``,
      `_Configure OPENAI_API_KEY ou ANTHROPIC_API_KEY no .env para receber respostas reais._`,
    ].join("\n");

    return {
      text,
      model: this.defaultModel,
      provider: this.name,
      inputTokens: estimateTokens(req.messages.map((m) => m.content).join("\n")),
      outputTokens: estimateTokens(text),
    };
  }
}

export function estimateTokens(text: string): number {
  // Aproximação simples: ~4 caracteres por token.
  return Math.max(1, Math.ceil(text.length / 4));
}
