import { prisma } from "@/lib/prisma";
import { AGENT_AREAS } from "@/lib/agents";
import { AgentCard } from "@/components/app/agent-card";

export const runtime = "edge";

export const metadata = { title: "Agentes" };

export default async function AgentsPage({
  searchParams,
}: {
  searchParams: { area?: string };
}) {
  const where = searchParams.area ? { area: searchParams.area } : {};
  const agents = await prisma.agent.findMany({
    where: { isActive: true, ...where },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Agentes especialistas</h1>
        <p className="text-sm text-muted-foreground">
          Escolha o agente apropriado para a sua dúvida ou tarefa.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <FilterChip label="Todos" href="/app/agentes" active={!searchParams.area} />
        {AGENT_AREAS.map((a) => (
          <FilterChip
            key={a.value}
            label={a.label}
            href={`/app/agentes?area=${a.value}`}
            active={searchParams.area === a.value}
          />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <AgentCard key={a.id} agent={a} />
        ))}
      </div>
    </div>
  );
}

function FilterChip({ label, href, active }: { label: string; href: string; active: boolean }) {
  return (
    <a
      href={href}
      className={`text-xs rounded-full border px-3 py-1.5 ${
        active ? "bg-primary text-primary-foreground border-primary" : "hover:bg-secondary"
      }`}
    >
      {label}
    </a>
  );
}
