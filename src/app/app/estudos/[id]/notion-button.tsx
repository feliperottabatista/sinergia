"use client";

import { useState } from "react";
import { Loader2, Notebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/lib/toast";

/**
 * Envia o estudo como página no Notion via /api/studies/[id]/export?format=notion.
 * Requer NOTION_TOKEN e NOTION_PARENT_PAGE_ID configurados no servidor.
 */
export function NotionButton({ studyId }: { studyId: string }) {
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true);
    try {
      const res = await fetch(
        `/api/studies/${studyId}/export?format=notion`,
      );
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? "Falha ao enviar para o Notion.");
      }
      const data = (await res.json()) as { url: string };
      toast.success("Página criada no Notion", "Abrindo em nova aba...");
      window.open(data.url, "_blank", "noopener");
    } catch (err) {
      toast.error(
        "Não foi possível enviar ao Notion",
        err instanceof Error ? err.message : undefined,
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button variant="outline" onClick={send} disabled={busy}>
      {busy ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Enviando…
        </>
      ) : (
        <>
          <Notebook className="h-3.5 w-3.5" /> Enviar para Notion
        </>
      )}
    </Button>
  );
}
