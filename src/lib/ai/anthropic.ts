import Anthropic from "@anthropic-ai/sdk";
import type { ChatRequest, ChatResponse, LLMProvider } from "./types";

export class AnthropicProvider implements LLMProvider {
  name = "anthropic";
  defaultModel: string;
  premiumModel: string;
  private client: Anthropic;

  constructor(apiKey: string, opts?: { defaultModel?: string; premiumModel?: string }) {
    this.client = new Anthropic({ apiKey });
    this.defaultModel = opts?.defaultModel ?? "claude-haiku-4-5-20251001";
    this.premiumModel = opts?.premiumModel ?? "claude-sonnet-4-6";
  }

  async chat(req: ChatRequest): Promise<ChatResponse> {
    const model = req.model ?? this.defaultModel;
    const system = req.messages
      .filter((m) => m.role === "system")
      .map((m) => m.content)
      .join("\n\n");

    const messages = req.messages
      .filter((m) => m.role !== "system")
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    const response = await this.client.messages.create({
      model,
      system: system || undefined,
      max_tokens: req.maxTokens ?? 1200,
      temperature: req.temperature ?? 0.4,
      messages,
    });

    const text = response.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");

    return {
      text,
      model,
      provider: this.name,
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
    };
  }
}
