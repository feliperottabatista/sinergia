import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PLANS, formatBRL, FEATURE_LABELS, type FeatureKey } from "@/lib/plans";

export const metadata = { title: "Preços" };

const FEATURES_TO_COMPARE: FeatureKey[] = [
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

export default function PricingPage() {
  return (
    <div className="container py-20 space-y-14">
      <header className="max-w-2xl space-y-4">
        <div className="eyebrow">Investimento</div>
        <h1 className="display-lg">Planos e preços</h1>
        <p className="text-muted-foreground leading-relaxed">
          Sem fidelidade, cobrança mensal. Comece pelo Essencial e expanda
          quando o volume de trabalho justificar.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <Card
            key={p.slug}
            className={
              i === 1
                ? "border-sa-mata ring-1 ring-sa-mata/40 shadow-lg"
                : "border-sa-sand/70"
            }
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-2xl font-medium">{p.name}</CardTitle>
                {i === 1 && <Badge>Mais escolhido</Badge>}
                {i === 2 && <Badge variant="warning">Premium</Badge>}
              </div>
              <div className="font-display text-4xl mt-3">
                {formatBRL(p.priceCents)}
                <span className="text-sm font-sans font-normal text-muted-foreground">/mês</span>
              </div>
              <CardDescription>{p.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="text-xs text-muted-foreground">
                Limite mensal: {p.monthlyTokens.toLocaleString("pt-BR")} tokens
              </div>
              {FEATURES_TO_COMPARE.map((k) => (
                <div
                  key={k}
                  className={p.features[k] ? "" : "text-muted-foreground line-through opacity-60"}
                >
                  · {FEATURE_LABELS[k]}
                </div>
              ))}
              <Button asChild className="w-full mt-3">
                <Link href={`/cadastrar?plan=${p.slug}`}>Escolher {p.name}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="surface p-7">
        <h2 className="display-md">Comparativo detalhado</h2>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 pr-4">Recurso</th>
                {PLANS.map((p) => (
                  <th key={p.slug} className="text-left py-2 pr-4">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES_TO_COMPARE.map((k) => (
                <tr key={k} className="border-b last:border-0">
                  <td className="py-2 pr-4">{FEATURE_LABELS[k]}</td>
                  {PLANS.map((p) => (
                    <td key={p.slug} className="py-2 pr-4">
                      {p.features[k] ? "✓" : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
