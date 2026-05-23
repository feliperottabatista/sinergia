import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { PlanGate } from "@/components/app/plan-gate";
import { FileDropzone } from "@/components/app/file-dropzone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { bytes, formatRelative } from "@/lib/utils";

export const runtime = "edge";

export const metadata = { title: "Análise de Arquivos" };

export default async function FilesPage() {
  const user = await requireUser();
  const features = (user.plan?.features ?? {}) as Record<string, boolean>;

  const files = await prisma.uploadedFile.findMany({
    where: { userId: user.id, parentFileId: null },
    orderBy: { createdAt: "desc" },
    include: { versions: true },
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Análise de arquivos</h1>
        <p className="text-sm text-muted-foreground">
          Envie PDF, DOCX, CSV ou TXT. Limitamos em 25 MB por arquivo.
        </p>
      </header>

      <PlanGate features={features} feature="files.analyze">
        <FileDropzone />

        <div className="grid gap-4 md:grid-cols-2 mt-6">
          {files.length === 0 && (
            <p className="text-sm text-muted-foreground">Nenhum arquivo ainda.</p>
          )}
          {files.map((f) => (
            <Link key={f.id} href={`/app/arquivos/${f.id}`}>
              <Card className="h-full hover:border-primary transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base truncate">{f.name}</CardTitle>
                    <Badge variant={f.status === "analyzed" ? "success" : "secondary"}>
                      {f.status}
                    </Badge>
                  </div>
                  <CardDescription>
                    {bytes(f.size)} · enviado {formatRelative(f.createdAt)}
                    {f.versions.length > 0 && ` · ${f.versions.length} versão(ões)`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {f.summary ?? "Sem resumo ainda. Abra para analisar."}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </PlanGate>
    </div>
  );
}
