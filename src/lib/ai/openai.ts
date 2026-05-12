import OpenAI from "openai";
import type { ChatRequest, ChatResponse, LLMProvider } from "./types";

export class OpenAIProvider implements LLMProvider {
  name = "openai";
  defaultModel: string;
  premiumModel: string;
  private client: OpenAI;

  constructor(apiKey: string, opts?: { defaultModel?: string; premiumModel?: string }) {
    this.client = new OpenAI({ apiKey });
    this.defaultModel = opts?.defaultModel ?? "gpt-4o-mini";
    this.premiumModel = opts?.premiumModel ?? "gpt-4o";
  }

  async chat(req: ChatRequest): Promise<ChatResponse> {
    const model = req.model ?? this.defaultModel;
    const response = await this.client.chat.completions.create({
      model,
      temperature: req.temperature ?? 0.4,
      max_tokens: req.maxTokens ?? 1200,
      messages: req.messages.map((m) => ({ role: m.role, content: m.content })),
    });
    const choice = response.choices[0];
    return {
      text: choice?.message?.content ?? "",
      model,
      provider: this.name,
      inputTokens: response.usage?.prompt_tokens ?? 0,
      outputTokens: response.usage?.completion_tokens ?? 0,
    };
  }
}
