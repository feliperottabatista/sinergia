"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function ChangePlanButton({ planSlug, isCurrent }: { planSlug: string; isCurrent: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function change() {
    setBusy(true);
    await fetch("/api/subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planSlug }),
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <Button
      className="w-full mt-3"
      variant={isCurrent ? "outline" : "default"}
      disabled={busy || isCurrent}
      onClick={change}
    >
      {isCurrent ? "Plano atual" : busy ? "Trocando..." : `Mudar para este plano`}
    </Button>
  );
}
