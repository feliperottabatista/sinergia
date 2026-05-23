export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface Tool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export interface ChatRequest {
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  model?: string;
  tools?: Tool[];
}

export interface ChatResponse {
  text: string;
  model: string;
  provider: string;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens?: number;
  cacheCreationTokens?: number;
}

export type ChatStreamEvent =
  | { type: "text"; text: string }
  | {
      type: "done";
      inputTokens: number;
      outputTokens: number;
      model: string;
      provider: string;
      cacheReadTokens?: number;
      cacheCreationTokens?: number;
    };

export interface LLMProvider {
  name: string;
  defaultModel: string;
  chat(req: ChatRequest): Promise<ChatResponse>;
  /** Implementação opcional — providers sem streaming nativo podem cair no chat() comum. */
  chatStream?(req: ChatRequest): AsyncIterable<ChatStreamEvent>;
}

export type FeatureScope =
  | "chat.agent"
  | "chat.whatsapp"
  | "file.summary"
  | "file.critical"
  | "file.checklist"
  | "file.chat"
  | "file.compare"
  | "study.section"
  | "library.search";
