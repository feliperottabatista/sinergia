import Link from "next/link";
import { Lock } from "lucide-react";
import { planHasFeature, FEATURE_LABELS, type FeatureKey } from "@/lib/plans";
import { Button } from "@/components/ui/button";

export function PlanGate({
  features,
  feature,
  children,
}: {
  features: Record<string, boolean> | null | undefined;
  feature: FeatureKey;
  children: React.ReactNode;
}) {
  if (planHasFeature(features, feature)) return <>{children}</>;
  return (
    <div className="surface p-8 text-center max-w-md mx-auto space-y-3">
      <Lock className="h-6 w-6 mx-auto text-muted-foreground" />
      <div className="font-medium">Recurso indisponível no plano atual</div>
      <p className="text-sm text-muted-foreground">
        <strong>{FEATURE_LABELS[feature]}</strong> está disponível em planos superiores.
      </p>
      <Button asChild>
        <Link href="/app/assinatura">Ver planos disponíveis</Link>
      </Button>
    </div>
  );
}
