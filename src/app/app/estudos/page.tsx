import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { PlanGate } from "@/components/app/plan-gate";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelative } from "@/lib/utils";
import { STUDY_TEMPLATES } from "@/lib/studies/templates";

export const runtime = "edge";

export const metadata = { title: "Estudos Ambientais" };

export default async function StudiesPage() {
  const user = await requireUser();
  const features = (user.plan?.features ?? {}) as Record<string, boolean>;

  const studies = await prisma.study.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Estudos ambientais</h1>
          <p className="text-sm text-muted-foreground">
            Construa estudos a partir de modelos e gere seções assistidas por IA.
          </p>
        </div>
        <Button asChild>
          <Link href="/app/estudos/novo">Novo estudo</Link>
        </Button>
      </header>

      <PlanGate features={features} feature="studies.builder">
        <section className="space-y-3">
          <h2 className="text-sm font-medium">Seus estudos</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {studies.length === 0 && (
              <p className="text-sm text-muted-foreground">Você ainda não criou estudos.</p>
            )}
            {studies.map((s) => (
              <Link key={s.id} href={`/app/estudos/${s.id}`}>
                <Card className="h-full hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{s.title}</CardTitle>
                      <Badge variant={s.status === "completed" ? "success" : "secondary"}>
                        {s.status}
                      </Badge>
                    </div>
                    <CardDescription>
                      Modelo: {s.template} · atualizado {formatRelative(s.updatedAt)}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-medium">Biblioteca de modelos</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {STUDY_TEMPLATES.map((t) => (
              <div key={t.key} className="surface p-4">
                <div className="font-medium">{t.title}</div>
                <p className="text-xs text-muted-foreground mt-1">{t.description}</p>
                <div className="text-xs text-muted-foreground mt-2">
                  {t.sections.length} seções
                </div>
              </div>
            ))}
          </div>
        </section>
      </PlanGate>
    </div>
  );
}
