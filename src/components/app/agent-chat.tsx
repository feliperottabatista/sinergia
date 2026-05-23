"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export function AgentChat({
  agentSlug,
  agentName,
  exampleQuestions,
}: {
  agentSlug: string;
  agentName: string;
  exampleQuestions: string[];
}) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [usage, setUsage] = useState<{ in: number; out: number } | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || streaming) return;

    setUsage(null);
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(`/api/agents/${agentSlug}/chat?stream=1`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
        body: JSON.stringify({ conversationId, messages: next }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        appendAssistant(`Erro: ${body?.error ?? "falha no envio"}`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        // Processa eventos SSE separados por linha em branco
        let idx: number;
        while ((idx = buffer.indexOf("\n\n")) !== -1) {
          const raw = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          const { event, data } = parseSSE(raw);
          if (!event) continue;
          handleEvent(event, data);
        }
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        appendAssistant("Erro de rede.");
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  }

  function appendAssistant(text: string) {
    setMessages((prev) => {
      const copy = [...prev];
      const last = copy[copy.length - 1];
      if (last?.role === "assistant") {
        copy[copy.length - 1] = { role: "assistant", content: text };
      } else {
        copy.push({ role: "assistant", content: text });
      }
      return copy;
    });
  }

  function handleEvent(event: string, data: string) {
    try {
      const payload = JSON.parse(data);
      if (event === "meta") {
        if (payload.conversationId) setConversationId(payload.conversationId);
      } else if (event === "delta") {
        setMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last?.role === "assistant") {
            copy[copy.length - 1] = {
              role: "assistant",
              content: last.content + (payload.text ?? ""),
            };
          }
          return copy;
        });
      } else if (event === "done") {
        setUsage({ in: payload.inputTokens, out: payload.outputTokens });
      } else if (event === "error") {
        appendAssistant(`Erro: ${payload.message ?? "falha no streaming"}`);
      }
    } catch {
      // ignora linhas inválidas
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  return (
    <div className="surface flex flex-col h-[78vh]">
      <header className="border-b border-sa-sand/60 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-sa-mata dark:text-sa-lichen" />
          <div className="font-display text-lg leading-none">{agentName}</div>
        </div>
        {usage && (
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
            {usage.in} in · {usage.out} out
          </div>
        )}
      </header>

      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.length === 0 && (
          <div className="space-y-4">
            <div className="eyebrow">Perguntas sugeridas</div>
            <div className="grid gap-2">
              {exampleQuestions.slice(0, 4).map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-left text-sm px-4 py-3 rounded-lg border border-sa-sand bg-sa-paper-soft/60 hover:border-sa-sage hover:bg-sa-sand/40 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground italic">
              A resposta aparece em tempo real à medida que o agente pensa.
            </p>
          </div>
        )}

        {messages.map((m, i) => {
          const isLastAssistant =
            i === messages.length - 1 && m.role === "assistant" && streaming;
          return (
            <div
              key={i}
              className={cn(
                "max-w-[85%] rounded-lg px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed",
                m.role === "user"
                  ? "ml-auto bg-sa-sand/70 text-sa-charcoal dark:bg-sa-mata/30 dark:text-foreground"
                  : "bg-sa-paper-soft border border-sa-sand/60 dark:bg-card",
              )}
            >
              {m.content || (isLastAssistant && <TypingDots />)}
              {isLastAssistant && m.content && <Caret />}
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      <form
        className="border-t border-sa-sand/60 p-3 flex gap-2 items-end"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <Textarea
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          placeholder="Pergunte ao agente — Enter envia, Shift+Enter quebra linha"
          className="resize-none flex-1"
          disabled={streaming}
        />
        {streaming ? (
          <Button type="button" variant="outline" onClick={stop}>
            Parar
          </Button>
        ) : (
          <Button type="submit" disabled={!input.trim()} aria-label="Enviar">
            <ArrowUp className="h-4 w-4" />
          </Button>
        )}
      </form>
    </div>
  );
}

function parseSSE(raw: string): { event: string; data: string } {
  let event = "message";
  const data: string[] = [];
  for (const line of raw.split("\n")) {
    if (line.startsWith("event:")) event = line.slice(6).trim();
    else if (line.startsWith("data:")) data.push(line.slice(5).trim());
  }
  return { event, data: data.join("\n") };
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1 items-center text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse [animation-delay:120ms]" />
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse [animation-delay:240ms]" />
    </span>
  );
}

function Caret() {
  return (
    <span
      className="inline-block w-[2px] h-4 bg-current align-middle ml-0.5 animate-pulse"
      aria-hidden
    />
  );
}
