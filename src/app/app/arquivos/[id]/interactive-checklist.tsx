"use client";

import { useEffect, useState } from "react";
import { Check, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChecklistItem {
  item: string;
  required: boolean;
  reference?: string;
}

/**
 * Checklist com persistência em localStorage por arquivo. O backend mantém a
 * lista canônica; este componente só registra o estado de "feito" do usuário.
 * Não envia ao servidor — é uma camada de conforto enquanto não há
 * persistência server-side para conclusão de itens.
 */
export function InteractiveChecklist({
  fileId,
  items,
}: {
  fileId: string;
  items: ChecklistItem[];
}) {
  const storageKey = `sa.checklist.${fileId}`;
  const [done, setDone] = useState<Set<number>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setDone(new Set(JSON.parse(raw) as number[]));
    } catch {
      // ignora
    }
    setHydrated(true);
  }, [storageKey]);

  function toggle(i: number) {
    const next = new Set(done);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setDone(next);
    localStorage.setItem(storageKey, JSON.stringify([...next]));
  }

  function exportText() {
    const lines = [
      "# Checklist de conformidade — Sinergia Ambiental",
      "",
      ...items.map((it, i) => {
        const mark = done.has(i) ? "[x]" : "[ ]";
        const ref = it.reference ? ` (${it.reference})` : "";
        const opt = it.required ? "" : " — opcional";
        return `- ${mark} ${it.item}${ref}${opt}`;
      }),
      "",
      `Gerado em ${new Date().toLocaleString("pt-BR")}.`,
    ].join("\n");

    const blob = new Blob([lines], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `checklist-${fileId.slice(0, 8)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const total = items.length;
  const completed = done.size;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
            <span>{completed} de {total} itens concluídos</span>
            <span className="font-mono">{pct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-sa-sand/60 overflow-hidden">
            <div
              className="h-full bg-sa-mata transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={exportText} disabled={total === 0}>
          <FileDown className="h-3.5 w-3.5" /> .md
        </Button>
      </div>

      <ul className="space-y-1.5">
        {items.map((it, i) => {
          const checked = hydrated && done.has(i);
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => toggle(i)}
                className={cn(
                  "w-full flex items-start gap-3 text-left text-sm px-3 py-2.5 rounded-md border transition-colors",
                  checked
                    ? "border-sa-eagle/40 bg-sa-lichen/20 text-muted-foreground"
                    : "border-sa-sand/60 hover:border-sa-sage hover:bg-sa-paper-soft/60",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors",
                    checked
                      ? "bg-sa-eagle border-sa-eagle text-white"
                      : "border-sa-stone",
                  )}
                >
                  {checked && <Check className="h-3 w-3" />}
                </span>
                <span className={cn("flex-1", checked && "line-through")}>
                  {it.item}
                  {it.reference && (
                    <span className="text-xs text-muted-foreground ml-1 font-mono">
                      · {it.reference}
                    </span>
                  )}
                  {!it.required && (
                    <span className="text-xs text-muted-foreground ml-1 italic">
                      (opcional)
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
