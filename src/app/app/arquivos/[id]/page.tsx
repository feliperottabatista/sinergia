import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { bytes, formatRelative } from "@/lib/utils";
import { FileDropzone } from "@/components/app/file-dropzone";
import { AnalyzeButton } from "./analyze-button";
import { FileChat } from "./file-chat";
import { CompareButton } from "./compare-button";

export default async function FileDetail({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const file = await prisma.uploadedFile.findFirst({
    where: { id: params.id, userId: user.id },
    include: { versions: { orderBy: { createdAt: "asc" } }, fileMessages: { orderBy: { createdAt: "asc" } } },
  });
  if (!file) notFound();

  const critical = (file.criticalPoints as { topic: string; risk: string; rationale: string }[] | null) ?? [];
  const checklist = (file.checklist as { item: string; required: boolean; reference?: string }[] | null) ?? [];

  return (
    <div className="space-y-6 max-w-6xl">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link href="/app/arquivos" className="text-xs text-muted-foreground hover:text-foreground">
            ← Voltar aos arquivos
          </Link>
          <h1 className="text-2xl font-semibold mt-1 truncate max-w-[60ch]">{file.name}</h1>
          <p className="text-xs text-muted-foreground">
            {bytes(file.size)} · {file.mimeType} · enviado {formatRelative(file.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={file.status === "analyzed" ? "success" : "secondary"}>{file.status}</Badge>
          <AnalyzeButton fileId={file.id} status={file.status} />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resumo executivo</CardTitle>
              <CardDescription>Síntese gerada após a análise.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm whitespace-pre-wrap">
              {file.summary ?? "Clique em \"Analisar agora\" para gerar o resumo."}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pontos críticos</CardTitle>
              <CardDescription>Itens que merecem atenção.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {critical.length === 0 && (
                <p className="text-sm text-muted-foreground">Nenhum ainda.</p>
              )}
              {critical.map((c, i) => (
                <div key={i} className="border-l-2 pl-3" style={{ borderColor: riskColor(c.risk) }}>
                  <div className="text-sm font-medium">{c.topic}</div>
                  <Badge variant={riskBadge(c.risk)}>{c.risk}</Badge>
                  <p className="text-xs text-muted-foreground mt-1">{c.rationale}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Checklist</CardTitle>
              <CardDescription>Para conferência rápida.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {checklist.length === 0 && (
                <p className="text-sm text-muted-foreground">Nenhum item ainda.</p>
              )}
              {checklist.map((item, i) => (
                <label key={i} className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="mt-1" />
                  <span>
                    {item.item}
                    {item.reference && (
                      <span className="text-muted-foreground"> · {item.reference}</span>
                    )}
                    {!item.required && (
                      <span className="text-muted-foreground"> (opcional)</span>
                    )}
                  </span>
                </label>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <FileChat fileId={file.id} initial={file.fileMessages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content }))} />

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Versões</CardTitle>
              <CardDescription>Envie uma nova versão e compare.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <FileDropzone parentFileId={file.id} />
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">Histórico</div>
                <div className="text-sm">
                  <div className="flex items-center justify-between border rounded-md p-2">
                    <span>v1 (atual)</span>
                    <span className="text-xs text-muted-foreground">{formatRelative(file.createdAt)}</span>
                  </div>
                  {file.versions.map((v, idx) => (
                    <div key={v.id} className="flex items-center justify-between border rounded-md p-2 mt-1">
                      <span>v{idx + 2}</span>
                      <CompareButton baseId={file.id} versionId={v.id} />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function riskColor(r: string) {
  if (r === "alto") return "hsl(0 70% 50%)";
  if (r === "medio") return "hsl(35 90% 50%)";
  return "hsl(150 50% 40%)";
}
function riskBadge(r: string): "destructive" | "warning" | "success" {
  if (r === "alto") return "destructive";
  if (r === "medio") return "warning";
  return "success";
}
