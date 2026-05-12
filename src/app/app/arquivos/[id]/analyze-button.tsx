"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function AnalyzeButton({ fileId, status }: { fileId: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    await fetch(`/api/files/${fileId}/analyze`, { method: "POST" });
    setBusy(false);
    router.refresh();
  }
  return (
    <Button onClick={run} disabled={busy} size="sm">
      {busy ? "Analisando..." : status === "analyzed" ? "Reanalisar" : "Analisar agora"}
    </Button>
  );
}
