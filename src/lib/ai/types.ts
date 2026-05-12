export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  model?: string;
}

export interface ChatResponse {
  text: string;
  model: string;
  provider: string;
  inputTokens: number;
  outputTokens: number;
}

export interface LLMProvider {
  name: string;
  defaultModel: string;
  chat(req: ChatRequest): Promise<ChatResponse>;
}

export type FeatureScope =
  | "chat.agent"
  | "file.summary"
  | "file.critical"
  | "file.checklist"
  | "file.chat"
  | "file.compare"
  | "study.section"
  | "library.search";
