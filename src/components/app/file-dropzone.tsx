"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FileDropzone({ parentFileId }: { parentFileId?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handle(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);
    setError(null);
    try {
      for (const f of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", f);
        if (parentFileId) fd.append("parentFileId", parentFileId);
        const res = await fetch("/api/files/upload", { method: "POST", body: fd });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data?.error ?? "Falha no upload.");
        }
      }
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro de upload.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handle(e.dataTransfer.files);
      }}
      className="border-2 border-dashed rounded-md p-8 text-center bg-card/40"
    >
      <Upload className="h-6 w-6 mx-auto text-muted-foreground" />
      <p className="text-sm mt-2">
        Arraste e solte um arquivo aqui, ou{" "}
        <label className="text-primary underline cursor-pointer">
          escolha do dispositivo
          <input
            type="file"
            multiple
            className="hidden"
            accept=".pdf,.docx,.csv,.txt"
            onChange={(e) => handle(e.target.files)}
            disabled={busy}
          />
        </label>
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        Tipos suportados: PDF, DOCX, CSV, TXT — até 25 MB
      </p>
      {busy && <p className="text-xs mt-2">Enviando...</p>}
      {error && <p className="text-xs mt-2 text-destructive">{error}</p>}
    </div>
  );
}
