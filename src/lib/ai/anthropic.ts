import Anthropic from "@anthropic-ai/sdk";
import type {
  ChatRequest,
  ChatResponse,
  ChatStreamEvent,
  LLMProvider,
  Tool,
} from "./types";

/**
 * AnthropicProvider — Claude (Anthropic) com três aprimoramentos:
 *
 *  1. Prompt caching: system prompts longos (os dos agentes) viajam com
 *     cache_control: { type: "ephemeral" }, reduzindo custo e latência em
 *     conversas em que o mesmo agente recebe várias mensagens.
 *
 *  2. Streaming: chatStream() devolve um async iterable de eventos com
 *     deltas de texto — usado pela rota SSE e pelo bot de WhatsApp para
 *     responder mais rápido em prompts grandes.
 *
 *  3. Tool use (opcional): se o ChatRequest trouxer tools, eles são
 *     repassados; o consumidor decide como executá-los.
 */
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
    const { model, system, messages, tools } = this.preparePayload(req);

    const response = await this.client.messages.create({
      model,
      system,
      max_tokens: req.maxTokens ?? 1200,
      temperature: req.temperature ?? 0.4,
      messages,
      ...(tools ? { tools } : {}),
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
      cacheReadTokens: (response.usage as { cache_read_input_tokens?: number })
        .cache_read_input_tokens,
      cacheCreationTokens: (response.usage as {
        cache_creation_input_tokens?: number;
      }).cache_creation_input_tokens,
    };
  }

  async *chatStream(req: ChatRequest): AsyncIterable<ChatStreamEvent> {
    const { model, system, messages, tools } = this.preparePayload(req);

    const stream = this.client.messages.stream({
      model,
      system,
      max_tokens: req.maxTokens ?? 1200,
      temperature: req.temperature ?? 0.4,
      messages,
      ...(tools ? { tools } : {}),
    });

    for await (const event of stream) {
      if (
        event.type === "content_block_delta" &&
        event.delta.type === "text_delta"
      ) {
        yield { type: "text", text: event.delta.text };
      }
    }

    const finalMessage = await stream.finalMessage();
    yield {
      type: "done",
      inputTokens: finalMessage.usage.input_tokens,
      outputTokens: finalMessage.usage.output_tokens,
      model,
      provider: this.name,
      cacheReadTokens: (finalMessage.usage as { cache_read_input_tokens?: number })
        .cache_read_input_tokens,
      cacheCreationTokens: (finalMessage.usage as {
        cache_creation_input_tokens?: number;
      }).cache_creation_input_tokens,
    };
  }

  /**
   * Empacota mensagens no formato esperado pelo SDK.
   * System prompts longos (>= 1024 chars) viajam com cache_control ephemeral
   * para ativar prompt caching.
   */
  private preparePayload(req: ChatRequest) {
    const model = req.model ?? this.defaultModel;
    const systemText = req.messages
      .filter((m) => m.role === "system")
      .map((m) => m.content)
      .join("\n\n");

    const system = systemText
      ? systemText.length >= 1024
        ? [
            {
              type: "text" as const,
              text: systemText,
              cache_control: { type: "ephemeral" as const },
            },
          ]
        : systemText
      : undefined;

    const messages = req.messages
      .filter((m) => m.role !== "system")
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    const tools = req.tools ? toAnthropicTools(req.tools) : undefined;

    return { model, system, messages, tools };
  }
}

function toAnthropicTools(tools: Tool[]) {
  return tools.map((t) => ({
    name: t.name,
    description: t.description,
    input_schema: t.inputSchema as Anthropic.Tool["input_schema"],
  }));
}
