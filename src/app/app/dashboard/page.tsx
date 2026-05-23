import Link from "next/link";
import {
  ArrowRight,
  Bot,
  FileSearch,
  FolderTree,
  MessageCircle,
  Library,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Sparkline } from "@/components/app/sparkline";
import { cn, formatRelative } from "@/lib/utils";

export const runtime = "edge";

export const metadata = { title: "Dashboard" };

const TIPS = [
  "Verifique se o RAPP do exercício anterior foi protocolado antes de 31 de março.",
  "Para PGRS, atualize a matriz de classificação ABNT NBR 10.004 a cada novo resíduo gerado.",
  "Em corpos receptores classe 2 (SC), valem CONAMA 357/05 + 430/11 + Lei estadual 14.675/09.",
  "Use o Agente de Geoprocessamento para conferir sobreposições de APP antes de protocolar o LAS.",
  "Toda saída técnica precisa de TRT — automatize o registro no encerramento do estudo.",
];

export default async function DashboardPage() {
  const user = await requireUser();

  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 3600 * 1000);

  const [convs, files, studies, usageThisMonth, usageDaily, waCount] = await Promise.all([
    prisma.conversation.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: {
        agent: { select: { name: true, slug: true } },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { content: true, role: true },
        },
      },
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
      where: { userId: user.id, createdAt: { gte: monthStart } },
      _sum: { inputTokens: true, outputTokens: true },
    }),
    prisma.usageLog.findMany({
      where: { userId: user.id, createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true, inputTokens: true, outputTokens: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.whatsAppConversation.count({
      where: { contact: { userId: user.id }, status: "active" },
    }),
  ]);

  const totalTokens =
    (usageThisMonth._sum.inputTokens ?? 0) + (usageThisMonth._sum.outputTokens ?? 0);
  const monthlyLimit = user.plan?.monthlyTokens ?? 0;
  const pct = monthlyLimit ? Math.min(100, Math.round((totalTokens / monthlyLimit) * 100)) : 0;

  // Sparkline de últimos 7 dias (tokens/dia)
  const series: number[] = Array.from({ length: 7 }, () => 0);
  const today = new Date();
  for (const log of usageDaily) {
    const day = Math.floor(
      (today.getTime() - new Date(log.createdAt).getTime()) / (24 * 3600 * 1000),
    );
    if (day >= 0 && day < 7) {
      series[6 - day] += (log.inputTokens ?? 0) + (log.outputTokens ?? 0);
    }
  }

  const studiesInProgress = studies.filter((s) => s.status !== "completed");
  const tip = TIPS[new Date().getDay() % TIPS.length];
  const firstName = (user.name ?? user.email).split(" ")[0];
  const greeting = getGreeting();

  return (
    <div className="space-y-10 max-w-6xl">
      {/* Cabeçalho — saudação técnica */}
      <header className="space-y-3">
        <div className="eyebrow">{greeting}</div>
        <h1 className="display-lg leading-tight">
          Olá, <span className="italic text-sa-mata dark:text-sa-lichen">{firstName}</span>.
        </h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          {tip}
        </p>
      </header>

      {/* KPI cards */}
      <section className="grid gap-5 md:grid-cols-4">
        <KpiCard
          label="Tokens este mês"
          value={totalTokens.toLocaleString("pt-BR")}
          hint={monthlyLimit ? `${pct}% de ${monthlyLimit.toLocaleString("pt-BR")}` : "sem limite"}
          chart={
            <Sparkline
              data={series}
              className="text-sa-mata dark:text-sa-lichen"
              width={120}
              height={36}
            />
          }
          progress={pct}
        />
        <KpiCard
          label="Conversas com agentes"
          value={String(convs.length)}
          hint={convs[0] ? `última: ${formatRelative(convs[0].updatedAt)}` : "nenhuma ainda"}
          icon={<Bot className="h-4 w-4" />}
          href="/app/agentes"
        />
        <KpiCard
          label="Arquivos analisados"
          value={String(files.length)}
          hint={files[0] ? files[0].name.slice(0, 28) : "nenhum upload"}
          icon={<FileSearch className="h-4 w-4" />}
          href="/app/arquivos"
        />
        <KpiCard
          label="Estudos em andamento"
          value={String(studiesInProgress.length)}
          hint={studiesInProgress[0]?.title.slice(0, 28) ?? "nenhum em curso"}
          icon={<FolderTree className="h-4 w-4" />}
          href="/app/estudos"
        />
      </section>

      {/* Atalhos rápidos */}
      <section>
        <div className="eyebrow mb-3">Atalhos</div>
        <div className="grid gap-3 md:grid-cols-3">
          <Shortcut
            icon={<Sparkles className="h-4 w-4" />}
            title="Iniciar nova conversa"
            sub="Escolher um agente especialista"
            href="/app/agentes"
          />
          <Shortcut
            icon={<FileSearch className="h-4 w-4" />}
            title="Analisar novo arquivo"
            sub="PDF, DOCX, CSV ou TXT"
            href="/app/arquivos"
          />
          <Shortcut
            icon={<FolderTree className="h-4 w-4" />}
            title="Começar um estudo"
            sub="LAS · RAS · PCA · RAPP · EIA/RIMA"
            href="/app/estudos/novo"
          />
        </div>
      </section>

      {/* Conversas + Arquivos */}
      <section className="grid gap-5 md:grid-cols-2">
        <Panel
          title="Conversas recentes"
          hint="Últimas interações com os agentes"
          href="/app/agentes"
          empty={
            <EmptyState
              icon={<Bot className="h-5 w-5" />}
              title="Comece falando com um agente"
              cta={{ label: "Abrir catálogo", href: "/app/agentes" }}
            />
          }
          items={convs.map((c) => ({
            href: `/app/agentes/${c.agent.slug}?conversation=${c.id}`,
            title: c.title,
            sub: `${c.agent.name} · ${formatRelative(c.updatedAt)}`,
            snippet: c.messages[0]?.content.slice(0, 120),
          }))}
        />

        <Panel
          title="Arquivos recentes"
          hint="Últimos uploads"
          href="/app/arquivos"
          empty={
            <EmptyState
              icon={<FileSearch className="h-5 w-5" />}
              title="Envie seu primeiro arquivo técnico"
              cta={{ label: "Subir arquivo", href: "/app/arquivos" }}
            />
          }
          items={files.map((f) => ({
            href: `/app/arquivos/${f.id}`,
            title: f.name,
            sub: `${formatRelative(f.createdAt)}`,
            badge: f.status,
          }))}
        />
      </section>

      {/* Estudos + WhatsApp */}
      <section className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <Panel
          title="Estudos em andamento"
          hint="Aguardando edição ou exportação"
          href="/app/estudos"
          empty={
            <EmptyState
              icon={<FolderTree className="h-5 w-5" />}
              title="Estruture seu próximo estudo"
              cta={{ label: "Novo estudo", href: "/app/estudos/novo" }}
            />
          }
          items={studiesInProgress.map((s) => ({
            href: `/app/estudos/${s.id}`,
            title: s.title,
            sub: `modelo ${s.template} · ${formatRelative(s.updatedAt)}`,
            badge: s.status,
          }))}
        />

        <div className="surface p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="eyebrow">Atendimento WhatsApp</div>
            <Badge variant={waCount > 0 ? "success" : "secondary"}>
              {waCount} ativo{waCount === 1 ? "" : "s"}
            </Badge>
          </div>
          <div className="flex items-start gap-3">
            <MessageCircle className="h-5 w-5 text-sa-mata dark:text-sa-lichen shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {waCount > 0
                ? `${waCount} conversa${waCount === 1 ? "" : "s"} com clientes em andamento. O bot por agente está respondendo automaticamente.`
                : "Clientes podem conversar direto com seus agentes especialistas pelo WhatsApp. Cadastre o primeiro contato para começar."}
            </p>
          </div>
          <Link
            href="/app/whatsapp"
            className="text-sm font-medium text-sa-mata dark:text-sa-lichen hover:underline inline-flex items-center gap-1"
          >
            Abrir caixa de WhatsApp <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-sa-sand/60 pt-4 text-xs text-muted-foreground italic flex items-start gap-2">
        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
        Lembrete: toda saída técnica gerada com apoio de IA deve ser revisada e
        responsabilizada via TRT do profissional habilitado.
      </footer>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 6) return "Madrugada técnica";
  if (h < 12) return "Bom dia · campo aberto";
  if (h < 18) return "Boa tarde · expediente";
  return "Boa noite · revisão";
}

function KpiCard({
  label,
  value,
  hint,
  chart,
  progress,
  icon,
  href,
}: {
  label: string;
  value: string;
  hint?: string;
  chart?: React.ReactNode;
  progress?: number;
  icon?: React.ReactNode;
  href?: string;
}) {
  const body = (
    <div className="surface p-5 h-full transition-colors hover:border-sa-sage">
      <div className="flex items-center justify-between">
        <div className="eyebrow">{label}</div>
        {icon && <span className="text-muted-foreground">{icon}</span>}
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <div className="font-display text-3xl text-sa-charcoal dark:text-foreground tabular-nums">
          {value}
        </div>
        {chart}
      </div>
      {progress !== undefined && (
        <div className="mt-3 h-1.5 rounded-full bg-sa-sand/60 overflow-hidden">
          <div
            className="h-full bg-sa-mata transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {hint && (
        <div className="text-xs text-muted-foreground mt-2 truncate">{hint}</div>
      )}
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

function Shortcut({
  icon,
  title,
  sub,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="surface p-5 flex items-center gap-4 transition-colors hover:border-sa-sage group"
    >
      <span className="h-10 w-10 rounded-md bg-sa-paper-soft dark:bg-sa-mata/20 grid place-items-center text-sa-mata dark:text-sa-lichen">
        {icon}
      </span>
      <div className="flex-1">
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

function Panel({
  title,
  hint,
  items,
  empty,
  href,
}: {
  title: string;
  hint?: string;
  items: { href: string; title: string; sub: string; snippet?: string; badge?: string }[];
  empty: React.ReactNode;
  href: string;
}) {
  return (
    <div className="surface p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-display text-xl leading-none">{title}</div>
          {hint && (
            <div className="text-xs text-muted-foreground mt-1">{hint}</div>
          )}
        </div>
        <Link
          href={href}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          ver todos →
        </Link>
      </div>
      {items.length === 0 ? (
        empty
      ) : (
        <ul className="space-y-2 flex-1">
          {items.map((it) => (
            <li key={it.href}>
              <Link
                href={it.href}
                className="block p-3 rounded-md border border-sa-sand/60 hover:border-sa-sage hover:bg-sa-paper-soft/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium text-sm truncate">{it.title}</div>
                  {it.badge && (
                    <Badge variant="secondary" className="shrink-0">
                      {it.badge}
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {it.sub}
                </div>
                {it.snippet && (
                  <div className="text-xs text-muted-foreground mt-2 line-clamp-2 italic">
                    {it.snippet}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  cta: { label: string; href: string };
}) {
  return (
    <div className="text-center py-8 px-4 border-dashed border-2 border-sa-sand/60 rounded-md">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sa-paper-soft text-sa-mata dark:bg-sa-mata/20 dark:text-sa-lichen mb-3">
        {icon}
      </div>
      <div className="text-sm font-medium">{title}</div>
      <Link
        href={cta.href}
        className="mt-3 inline-flex items-center gap-1 text-sm text-sa-mata dark:text-sa-lichen hover:underline"
      >
        {cta.label} <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
