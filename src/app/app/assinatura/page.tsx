import { requireUser } from "@/lib/session";
import { PLANS, FEATURE_LABELS, formatBRL, type FeatureKey } from "@/lib/plans";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangePlanButton } from "./change-plan-button";

export const runtime = "edge";

export const metadata = { title: "Assinatura" };

const COMPARE: FeatureKey[] = [
  "agents.basic",
  "agents.senior",
  "files.analyze",
  "files.compare",
  "studies.builder",
  "library.search",
  "library.semantic",
  "models.premium",
  "team.multi",
];

export default async function SubscriptionPage() {
  const user = await requireUser();
  return (
    <div className="space-y-6 max-w-5xl">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Assinatura</h1>
        <p className="text-sm text-muted-foreground">
          Plano atual: <strong>{user.plan?.name ?? "Sem plano"}</strong>
          {user.plan && (
            <> · {formatBRL(user.plan.priceCents)}/mês</>
          )}
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((p) => {
          const isCurrent = user.plan?.slug === p.slug;
          return (
            <Card key={p.slug} className={isCurrent ? "border-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{p.name}</CardTitle>
                  {isCurrent && <Badge>Atual</Badge>}
                </div>
                <div className="text-2xl font-semibold mt-1">
                  {formatBRL(p.priceCents)}
                  <span className="text-sm font-normal text-muted-foreground">/mês</span>
                </div>
                <CardDescription>{p.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                {COMPARE.map((k) => (
                  <div key={k} className={p.features[k] ? "" : "text-muted-foreground line-through opacity-60"}>
                    · {FEATURE_LABELS[k]}
                  </div>
                ))}
                <ChangePlanButton planSlug={p.slug} planName={p.name} isCurrent={isCurrent} />
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="surface p-4 text-xs text-muted-foreground">
        Esta plataforma de demonstração não cobra valores. Em produção, a troca
        de plano dispara o fluxo de pagamento e ajusta o ciclo proporcional.
      </div>
    </div>
  );
}
