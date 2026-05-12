"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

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
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || sending) return;
    setSending(true);
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    try {
      const res = await fetch(`/api/agents/${agentSlug}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages([...next, { role: "assistant", content: `Erro: ${data?.error ?? "falha"}` }]);
      } else {
        setMessages([...next, { role: "assistant", content: data.text }]);
      }
    } catch (e) {
      setMessages([...next, { role: "assistant", content: "Erro de rede." }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="surface flex flex-col h-[78vh]">
      <div className="border-b px-4 py-3 text-sm font-medium">{agentName}</div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Comece com uma das perguntas sugeridas ou escreva sua dúvida.
            </p>
            <div className="grid gap-2">
              {exampleQuestions.slice(0, 4).map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-left text-sm px-3 py-2 rounded-md border hover:border-primary hover:bg-secondary transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-md px-4 py-3 text-sm whitespace-pre-wrap ${
              m.role === "user"
                ? "ml-auto bg-primary text-primary-foreground"
                : "bg-secondary"
            }`}
          >
            {m.content}
          </div>
        ))}
        {sending && (
          <div className="bg-secondary max-w-[60%] rounded-md px-4 py-3 text-sm text-muted-foreground">
            Pensando...
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <form
        className="border-t p-3 flex gap-2"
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
          placeholder="Faça sua pergunta — Enter envia, Shift+Enter quebra linha"
          className="resize-none"
        />
        <Button type="submit" disabled={sending || !input.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
