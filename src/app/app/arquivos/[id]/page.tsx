import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { Badge } from "@/components/ui/badge";
import { bytes, formatRelative } from "@/lib/utils";
import { FileDropzone } from "@/components/app/file-dropzone";
import { AnalyzeButton } from "./analyze-button";
import { FileChat } from "./file-chat";
import { CompareButton } from "./compare-button";
import { InteractiveChecklist } from "./interactive-checklist";
import { CriticalPointsList } from "./critical-points";

export const runtime = "edge";

export default async function FileDetail({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const file = await prisma.uploadedFile.findFirst({
    where: { id: params.id, userId: user.id },
    include: {
      versions: { orderBy: { createdAt: "asc" } },
      fileMessages: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!file) notFound();

  const critical = (file.criticalPoints as
    | { topic: string; risk: string; rationale: string }[]
    | null) ?? [];
  const checklist = (file.checklist as
    | { item: string; required: boolean; reference?: string }[]
    | null) ?? [];

  const isAnalyzed = file.status === "analyzed";

  return (
    <div className="space-y-6 max-w-6xl">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2 min-w-0">
          <Link
            href="/app/arquivos"
            className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Voltar aos arquivos
          </Link>
          <div className="flex items-start gap-3">
            <span className="mt-1 h-10 w-10 rounded-md bg-sa-paper-soft dark:bg-sa-mata/20 grid place-items-center text-sa-mata dark:text-sa-lichen shrink-0">
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h1 className="display-md truncate">{file.name}</h1>
              <p className="text-xs text-muted-foreground mt-1 font-mono">
                {bytes(file.size)} · {file.mimeType} · enviado{" "}
                {formatRelative(file.createdAt)}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={isAnalyzed ? "success" : "secondary"}>
            {file.status}
          </Badge>
          <AnalyzeButton fileId={file.id} status={file.status} />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <div className="space-y-5">
          {/* Resumo */}
          <section className="surface p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="eyebrow">Resumo executivo</div>
                <h2 className="font-display text-xl mt-1">Síntese técnica</h2>
              </div>
              <Sparkles className="h-4 w-4 text-sa-mata dark:text-sa-lichen" />
            </div>
            {file.summary ? (
              <div className="text-sm leading-relaxed whitespace-pre-wrap">
                {file.summary}
              </div>
            ) : (
              <div className="text-sm text-muted-foreground italic py-3">
                Clique em <span className="font-medium not-italic">Analisar agora</span>{" "}
                para gerar o resumo, identificar pontos críticos e montar o
                checklist automaticamente.
              </div>
            )}
          </section>

          {/* Pontos críticos */}
          <section className="surface p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="eyebrow">Pontos críticos</div>
                <h2 className="font-display text-xl mt-1">
                  O que merece atenção
                </h2>
              </div>
              {critical.length > 0 && (
                <Badge variant="secondary">{critical.length}</Badge>
              )}
            </div>
            <CriticalPointsList points={critical as never} />
          </section>

          {/* Checklist */}
          <section className="surface p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="eyebrow">Checklist de conformidade</div>
                <h2 className="font-display text-xl mt-1">Para conferência</h2>
              </div>
            </div>
            {checklist.length > 0 ? (
              <InteractiveChecklist fileId={file.id} items={checklist} />
            ) : (
              <div className="text-sm text-muted-foreground italic py-2">
                O checklist é gerado durante a análise.
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <FileChat
            fileId={file.id}
            initial={file.fileMessages.map((m) => ({
              role: m.role as "user" | "assistant",
              content: m.content,
            }))}
          />

          <section className="surface p-5">
            <div className="eyebrow mb-3">Versões</div>
            <FileDropzone parentFileId={file.id} />
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between px-3 py-2 rounded-md border border-sa-sand/60 bg-sa-paper-soft/50 text-sm">
                <span className="font-medium">v1 (atual)</span>
                <span className="text-xs text-muted-foreground">
                  {formatRelative(file.createdAt)}
                </span>
              </div>
              {file.versions.map((v, idx) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between px-3 py-2 rounded-md border border-sa-sand/60 text-sm"
                >
                  <span>
                    v{idx + 2}{" "}
                    <span className="text-xs text-muted-foreground ml-1">
                      {formatRelative(v.createdAt)}
                    </span>
                  </span>
                  <CompareButton baseId={file.id} versionId={v.id} />
                </div>
              ))}
              {file.versions.length === 0 && (
                <p className="text-xs text-muted-foreground italic mt-2">
                  Suba uma nova versão para habilitar comparação.
                </p>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
