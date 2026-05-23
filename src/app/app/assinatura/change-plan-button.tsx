"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/lib/toast";

export function ChangePlanButton({
  planSlug,
  planName,
  isCurrent,
}: {
  planSlug: string;
  planName: string;
  isCurrent: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function change() {
    setBusy(true);
    try {
      const res = await fetch("/api/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planSlug }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? "Falha na troca de plano.");
      }
      toast.success(`Plano alterado para ${planName}`, "Os recursos novos já estão disponíveis.");
      router.refresh();
    } catch (e) {
      toast.error("Não foi possível trocar o plano", e instanceof Error ? e.message : undefined);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button
      className="w-full mt-3"
      variant={isCurrent ? "outline" : "default"}
      disabled={busy || isCurrent}
      onClick={change}
    >
      {isCurrent ? (
        "Plano atual"
      ) : busy ? (
        <>
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Trocando…
        </>
      ) : (
        `Mudar para ${planName}`
      )}
    </Button>
  );
}
