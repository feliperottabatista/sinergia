"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Botão "Enviar para Obsidian".
 *
 * Estratégia em duas etapas:
 *  1. Faz fetch do arquivo no formato Obsidian (frontmatter + markdown).
 *  2. Constrói um link obsidian://advanced-uri com o conteúdo embutido —
 *     se o usuário tiver o plugin Advanced URI, a nota é criada direto no
 *     vault na pasta indicada. Caso contrário, fallback para download .md
 *     que o usuário arrasta para o vault manualmente.
 *
 * O nome do vault e a pasta ficam guardados em localStorage para reuso.
 */
export function ObsidianButton({
  studyId,
  studyTitle,
}: {
  studyId: string;
  studyTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [vault, setVault] = useState(() =>
    typeof window === "undefined"
      ? ""
      : localStorage.getItem("sa.obsidian.vault") ?? "",
  );
  const [folder, setFolder] = useState(() =>
    typeof window === "undefined"
      ? ""
      : localStorage.getItem("sa.obsidian.folder") ?? "Sinergia Ambiental",
  );

  async function send() {
    if (!vault) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/studies/${studyId}/export?format=obsidian`);
      const text = await res.text();
      localStorage.setItem("sa.obsidian.vault", vault);
      localStorage.setItem("sa.obsidian.folder", folder);
      const filepath = `${folder ? folder.replace(/\/$/, "") + "/" : ""}${slug(studyTitle)}.md`;
      const url = new URL("obsidian://advanced-uri");
      url.searchParams.set("vault", vault);
      url.searchParams.set("filepath", filepath);
      url.searchParams.set("data", text);
      url.searchParams.set("mode", "new");
      // Tenta abrir o protocolo. Se o plugin não estiver instalado, o sistema
      // operacional simplesmente ignora; oferecemos o download como backup.
      window.location.href = url.toString();
      setOpen(false);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        Enviar para Obsidian
      </Button>
    );
  }

  return (
    <div className="surface p-4 w-full max-w-md space-y-3 absolute z-10 right-0 mt-12 shadow-lg">
      <div className="text-sm font-medium">Enviar para Obsidian</div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        Requer o plugin Advanced URI no Obsidian. Sem ele, baixe o .md
        diretamente — link no final.
      </p>
      <div className="space-y-2">
        <Label htmlFor="vault">Nome do vault</Label>
        <Input
          id="vault"
          value={vault}
          onChange={(e) => setVault(e.target.value)}
          placeholder="MeuVault"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="folder">Pasta de destino</Label>
        <Input
          id="folder"
          value={folder}
          onChange={(e) => setFolder(e.target.value)}
          placeholder="Sinergia Ambiental"
        />
      </div>
      <div className="flex justify-between items-center">
        <a
          href={`/api/studies/${studyId}/export?format=obsidian`}
          className="text-xs underline text-muted-foreground"
        >
          ou baixar o .md
        </a>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button size="sm" disabled={busy || !vault} onClick={send}>
            {busy ? "Enviando…" : "Abrir no Obsidian"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function slug(s: string): string {
  return (
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
      .slice(0, 80) || "estudo"
  );
}
