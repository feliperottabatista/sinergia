"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Loader2 } from "lucide-react";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

export function FileDropzone({ parentFileId }: { parentFileId?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);

  async function handle(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);
    try {
      for (const f of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", f);
        if (parentFileId) fd.append("parentFileId", parentFileId);
        const res = await fetch("/api/files/upload", { method: "POST", body: fd });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(data?.error ?? "Falha no upload.");
        }
        toast.success("Arquivo enviado", f.name);
      }
      router.refresh();
    } catch (e: unknown) {
      toast.error(
        "Falha no upload",
        e instanceof Error ? e.message : "Tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handle(e.dataTransfer.files);
      }}
      className={cn(
        "relative border-2 border-dashed rounded-md p-8 text-center transition-colors",
        dragging
          ? "border-sa-mata bg-sa-paper-soft"
          : "border-sa-sand bg-card/40",
        busy && "opacity-75",
      )}
    >
      {busy ? (
        <Loader2 className="h-6 w-6 mx-auto text-sa-mata dark:text-sa-lichen animate-spin" />
      ) : (
        <Upload className="h-6 w-6 mx-auto text-muted-foreground" />
      )}
      <p className="text-sm mt-3">
        {dragging ? (
          <span className="font-medium text-sa-mata dark:text-sa-lichen">
            Solte para enviar
          </span>
        ) : (
          <>
            Arraste e solte um arquivo aqui, ou{" "}
            <label className="text-sa-mata dark:text-sa-lichen underline cursor-pointer font-medium">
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
          </>
        )}
      </p>
      <p className="text-xs text-muted-foreground mt-2">
        Tipos suportados: PDF · DOCX · CSV · TXT — até 25 MB cada
      </p>
    </div>
  );
}
