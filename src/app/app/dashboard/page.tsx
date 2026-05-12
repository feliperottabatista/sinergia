import Link from "next/link";
import { ArrowRight, Bot, FileSearch, FolderTree } from "lucide-react";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatRelative } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();

  const [convs, files, studies, usageThisMonth] = await Promise.all([
    prisma.conversation.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: { agent: { select: { name: true, slug: true } } },
    }),
    prisma.uploadedFile.findMany({
      where: { userId: user.id, parentFileId: null },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.study.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.usageLog.aggregate({
      where: {
        userId: user.id,
        createdAt: { gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) },
      },
      _sum: { inputTokens: true, outputTokens: true },
    }),
  ]);

  const totalTokens =
    (usageThisMonth._sum.inputTokens ?? 0) + (usageThisMonth._sum.outputTokens ?? 0);
  const monthlyLimit = user.plan?.monthlyTokens ?? 0;
  const pct = monthlyLimit ? Math.min(100, Math.round((totalTokens / monthlyLimit) * 100)) : 0;

  return (
    <div className="space-y-8 max-w-6xl">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Visão geral de uso, conversas, arquivos e estudos em andamento.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Tokens utilizados no mês</CardDescription>
            <CardTitle className="text-2xl">{totalTokens.toLocaleString("pt-BR")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {pct}% do limite mensal ({monthlyLimit.toLocaleString("pt-BR")})
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Arquivos analisados</CardDescription>
            <CardTitle className="text-2xl">{files.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <Button asChild variant="ghost" size="sm">
              <Link href="/app/arquivos">
                Ver análise de arquivos <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Estudos em andamento</CardDescription>
            <CardTitle className="text-2xl">{studies.filter((s) => s.status !== "completed").length}</CardTitle>
          </CardHeader>
          <CardContent>
            <Button asChild variant="ghost" size="sm">
              <Link href="/app/estudos">
                Ver estudos <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <ShortcutCard
          icon={<Bot className="h-5 w-5 text-primary" />}
          title="Falar com um agente"
          href="/app/agentes"
        />
        <ShortcutCard
          icon={<FileSearch className="h-5 w-5 text-primary" />}
          title="Analisar um arquivo"
          href="/app/arquivos"
        />
        <ShortcutCard
          icon={<FolderTree className="h-5 w-5 text-primary" />}
          title="Iniciar um estudo"
          href="/app/estudos/novo"
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Conversas recentes</CardTitle>
            <CardDescription>Últimas interações com os agentes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {convs.length === 0 && (
              <p className="text-sm text-muted-foreground">Nenhuma conversa ainda.</p>
            )}
            {convs.map((c) => (
              <Link
                key={c.id}
                href={`/app/agentes/${c.agent.slug}?conversation=${c.id}`}
                className="block p-3 rounded-md border hover:bg-secondary text-sm"
              >
                <div className="font-medium truncate">{c.title}</div>
                <div className="text-xs text-muted-foreground">
                  {c.agent.name} · {formatRelative(c.updatedAt)}
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Arquivos recentes</CardTitle>
            <CardDescription>Últimos uploads analisados</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {files.length === 0 && (
              <p className="text-sm text-muted-foreground">Nenhum arquivo ainda.</p>
            )}
            {files.map((f) => (
              <Link
                key={f.id}
                href={`/app/arquivos/${f.id}`}
                className="block p-3 rounded-md border hover:bg-secondary text-sm"
              >
                <div className="font-medium truncate">{f.name}</div>
                <div className="text-xs text-muted-foreground">
                  status: {f.status} · {formatRelative(f.createdAt)}
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function ShortcutCard({
  icon,
  title,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  href: string;
}) {
  return (
    <Link href={href} className="surface p-4 flex items-center justify-between hover:border-primary transition-colors">
      <div className="flex items-center gap-3">
        {icon}
        <div className="text-sm font-medium">{title}</div>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground" />
    </Link>
  );
}
