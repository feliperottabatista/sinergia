"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AnalyzeButton({ fileId, status }: { fileId: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/files/${fileId}/analyze`, { method: "POST" });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? "Falha na análise.");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button onClick={run} disabled={busy} size="sm">
        {busy ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Analisando…
          </>
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5" />
            {status === "analyzed" ? "Reanalisar" : "Analisar agora"}
          </>
        )}
      </Button>
      {error && (
        <span className="text-[11px] text-destructive max-w-[200px] text-right">{error}</span>
      )}
    </div>
  );
}
