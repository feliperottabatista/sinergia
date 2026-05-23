"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export function FileChat({ fileId, initial }: { fileId: string; initial: Msg[] }) {
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setBusy(true);
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    const res = await fetch(`/api/files/${fileId}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next }),
    });
    const data = (await res.json()) as { text?: string; error?: string };
    setMessages([
      ...next,
      {
        role: "assistant",
        content: res.ok ? data.text ?? "" : `Erro: ${data?.error ?? "falha"}`,
      },
    ]);
    setBusy(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Chat sobre o documento</CardTitle>
        <CardDescription>Pergunte sobre o conteúdo deste arquivo.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="max-h-72 overflow-y-auto space-y-2">
          {messages.length === 0 && (
            <p className="text-xs text-muted-foreground">
              Comece perguntando “quais são as obrigações principais deste documento?”.
            </p>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`text-sm rounded-md px-3 py-2 whitespace-pre-wrap ${
                m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary"
              }`}
            >
              {m.content}
            </div>
          ))}
          {busy && <div className="text-xs text-muted-foreground">Pensando...</div>}
        </div>
        <div className="flex gap-2">
          <Textarea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            className="resize-none"
            placeholder="Pergunte algo sobre o documento..."
          />
          <Button size="icon" onClick={send} disabled={busy || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
