import { AlertOctagon, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CriticalPoint {
  topic: string;
  risk: "alto" | "medio" | "baixo" | string;
  rationale: string;
}

const RISK_META: Record<
  string,
  { label: string; bar: string; chip: string; icon: React.ReactNode }
> = {
  alto: {
    label: "Risco alto",
    bar: "bg-sa-terracotta",
    chip: "bg-sa-terracotta/15 text-sa-terracotta border border-sa-terracotta/40",
    icon: <AlertOctagon className="h-3.5 w-3.5" />,
  },
  medio: {
    label: "Atenção",
    bar: "bg-sa-amber",
    chip: "bg-sa-amber/15 text-sa-amber border border-sa-amber/40",
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
  baixo: {
    label: "Observação",
    bar: "bg-sa-eagle",
    chip: "bg-sa-eagle/15 text-sa-eagle border border-sa-eagle/40",
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
  },
};

export function CriticalPointsList({ points }: { points: CriticalPoint[] }) {
  if (points.length === 0) {
    return (
      <div className="text-sm text-muted-foreground italic py-2">
        Nenhum ponto crítico identificado. Pode ser que o documento ainda não
        tenha sido analisado, ou que esteja em conformidade nos itens avaliados.
      </div>
    );
  }

  const grouped = points.reduce<Record<string, CriticalPoint[]>>((acc, p) => {
    const key = p.risk in RISK_META ? p.risk : "baixo";
    (acc[key] ??= []).push(p);
    return acc;
  }, {});

  const order = ["alto", "medio", "baixo"];

  return (
    <div className="space-y-5">
      <div className="flex gap-3 text-xs text-muted-foreground">
        {order.map((r) => {
          const count = grouped[r]?.length ?? 0;
          const meta = RISK_META[r];
          return (
            <div key={r} className="flex items-center gap-1.5">
              <span className={cn("h-2 w-2 rounded-full", meta.bar)} />
              <span className="font-medium tabular-nums">{count}</span>
              <span>{meta.label.toLowerCase()}</span>
            </div>
          );
        })}
      </div>

      <ul className="space-y-3">
        {order.flatMap((r) => grouped[r] ?? []).map((p, i) => {
          const meta = RISK_META[p.risk] ?? RISK_META.baixo;
          return (
            <li
              key={i}
              className="relative overflow-hidden rounded-md border border-sa-sand/60 bg-card pl-4"
            >
              <span
                className={cn("absolute inset-y-0 left-0 w-1", meta.bar)}
                aria-hidden
              />
              <div className="p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium text-sm">{p.topic}</div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-medium",
                      meta.chip,
                    )}
                  >
                    {meta.icon}
                    {meta.label}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {p.rationale}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
