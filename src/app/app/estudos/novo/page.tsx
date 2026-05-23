import { requireUser } from "@/lib/session";
import { PlanGate } from "@/components/app/plan-gate";
import { StudyWizard } from "@/components/app/study-wizard";

export const runtime = "edge";

export const metadata = { title: "Novo estudo" };

export default async function NewStudyPage() {
  const user = await requireUser();
  const features = (user.plan?.features ?? {}) as Record<string, boolean>;
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Novo estudo</h1>
        <p className="text-sm text-muted-foreground">
          Preencha as etapas. Você pode salvar a qualquer momento.
        </p>
      </header>
      <PlanGate features={features} feature="studies.builder">
        <StudyWizard />
      </PlanGate>
    </div>
  );
}
