import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { AgentChat } from "@/components/app/agent-chat";
import { requireUser } from "@/lib/session";
import { planHasFeature } from "@/lib/plans";
import { PlanGate } from "@/components/app/plan-gate";

export const runtime = "edge";

export default async function AgentDetailPage({ params }: { params: { slug: string } }) {
  const user = await requireUser();
  const agent = await prisma.agent.findUnique({ where: { slug: params.slug } });
  if (!agent) notFound();

  const features = (user.plan?.features ?? {}) as Record<string, boolean>;
  const needsPremium = agent.isPremium;
  const allowed =
    planHasFeature(features, "agents.basic") &&
    (!needsPremium || planHasFeature(features, "agents.senior"));

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_3fr] max-w-7xl">
      <aside className="space-y-3 surface p-5 h-fit">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold">{agent.name}</h1>
          {agent.isPremium && <Badge variant="warning">Premium</Badge>}
        </div>
        <p className="text-sm text-muted-foreground">{agent.description}</p>
        <div className="text-xs text-muted-foreground space-y-1">
          <div>
            <span className="font-medium text-foreground">Especialidade:</span> {agent.specialty}
          </div>
          <div>
            <span className="font-medium text-foreground">Temperatura:</span> {agent.temperature}
          </div>
          <div>
            <span className="font-medium text-foreground">Modo de resposta:</span> {agent.responseMode}
          </div>
        </div>
        <div className="pt-2 text-xs">
          <div className="font-medium">Fontes</div>
          <ul className="list-disc pl-5 text-muted-foreground space-y-0.5 mt-1">
            {(agent.allowedSources as string[]).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="pt-2 text-xs">
          <div className="font-medium">Limitações</div>
          <p className="text-muted-foreground mt-1">{agent.limitations}</p>
        </div>
        <div className="pt-2 text-xs">
          <div className="font-medium">Perguntas de exemplo</div>
          <ul className="list-disc pl-5 text-muted-foreground space-y-0.5 mt-1">
            {(agent.exampleQuestions as string[]).map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      </aside>

      <section>
        {!allowed ? (
          <PlanGate features={features} feature={needsPremium ? "agents.senior" : "agents.basic"}>
            <></>
          </PlanGate>
        ) : (
          <AgentChat
            agentSlug={agent.slug}
            agentName={agent.name}
            exampleQuestions={agent.exampleQuestions as string[]}
          />
        )}
      </section>
    </div>
  );
}
