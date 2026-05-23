"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CompareButton({ baseId, versionId }: { baseId: string; versionId: string }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ summary: string; differences: { topic: string; before: string; after: string; impact: string }[] } | null>(null);
  async function run() {
    setBusy(true);
    const res = await fetch("/api/files/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseId, versionId }),
    });
    setBusy(false);
    if (res.ok) setResult(await res.json());
  }
  return (
    <div>
      <Button variant="outline" size="sm" onClick={run} disabled={busy}>
        {busy ? "Comparando..." : "Comparar"}
      </Button>
      {result && (
        <div className="mt-2 p-2 rounded-md bg-secondary text-xs space-y-2 max-w-md">
          <div className="font-medium">{result.summary}</div>
          <ul className="space-y-1">
            {result.differences.slice(0, 5).map((d, i) => (
              <li key={i}>
                <strong>{d.topic}:</strong> {d.before} → {d.after}{" "}
                <span className="text-muted-foreground">({d.impact})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
