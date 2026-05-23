import type {
  ChatRequest,
  ChatStreamEvent,
  LLMProvider,
} from "./types";

/**
 * Adaptador universal de streaming: se o provider tem chatStream nativo, usa.
 * Caso contrário, chama chat() e devolve a resposta inteira num único delta.
 */
export async function* streamChat(
  provider: LLMProvider,
  req: ChatRequest,
): AsyncIterable<ChatStreamEvent> {
  if (provider.chatStream) {
    yield* provider.chatStream(req);
    return;
  }
  const resp = await provider.chat(req);
  yield { type: "text", text: resp.text };
  yield {
    type: "done",
    inputTokens: resp.inputTokens,
    outputTokens: resp.outputTokens,
    model: resp.model,
    provider: resp.provider,
  };
}

/** Helper para transformar um async iterable em ReadableStream para uma rota SSE. */
export function toSSE(events: AsyncIterable<ChatStreamEvent>): ReadableStream {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      try {
        for await (const ev of events) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(ev)}\n\n`));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        controller.enqueue(
          encoder.encode(`event: error\ndata: ${JSON.stringify({ message: msg })}\n\n`),
        );
      } finally {
        controller.close();
      }
    },
  });
}
