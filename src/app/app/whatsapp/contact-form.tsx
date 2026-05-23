"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AgentOption {
  slug: string;
  name: string;
}

export function WhatsAppContactForm({ agents }: { agents: AgentOption[] }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="surface p-5 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setSubmitting(true);
        setError(null);
        try {
          const res = await fetch("/api/whatsapp/contacts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              phoneNumber: fd.get("phoneNumber"),
              name: fd.get("name") || undefined,
              defaultAgentSlug: fd.get("defaultAgentSlug") || undefined,
              optedIn: fd.get("optedIn") === "on",
              notes: fd.get("notes") || undefined,
            }),
          });
          if (!res.ok) {
            const body = (await res.json().catch(() => ({}))) as { error?: string };
            throw new Error(body.error ?? "Falha ao cadastrar contato.");
          }
          (e.target as HTMLFormElement).reset();
          router.refresh();
        } catch (err) {
          setError(err instanceof Error ? err.message : "Erro inesperado.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Telefone (E.164)</Label>
        <Input
          id="phoneNumber"
          name="phoneNumber"
          required
          placeholder="+55489..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="name">Nome do cliente</Label>
        <Input id="name" name="name" placeholder="Construtora Exemplo" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="defaultAgentSlug">Agente padrão</Label>
        <select
          id="defaultAgentSlug"
          name="defaultAgentSlug"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          defaultValue=""
        >
          <option value="">Roteamento automático</option>
          {agents.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <input
          id="optedIn"
          name="optedIn"
          type="checkbox"
          className="h-4 w-4 accent-sa-mata"
        />
        <Label htmlFor="optedIn" className="cursor-pointer">
          Cliente autorizou receber respostas automáticas
        </Label>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notas internas</Label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        />
      </div>
      {error && <div className="text-sm text-destructive">{error}</div>}
      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Salvando…" : "Salvar contato"}
      </Button>
    </form>
  );
}
