import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Ambiental — v4 oficial (manual de marca v1.2).
 *
 * Duas formas foliares preenchidas que se encaixam dentro de um círculo de
 * respiração. O espaço negativo entre as duas folhas traça a "curva da
 * sinergia" em S — assinatura editorial da marca.
 *
 *   • Folha A — superior, curvando para a direita. Ponta no topo, corpo
 *     varrendo no sentido horário.
 *   • Folha B — inferior, curvando para a esquerda. Espelho de A em 180°.
 *   • Círculo de respiração — 1,4 pt em currentColor, opacidade 0,55.
 *
 * Em modo escuro recolore automaticamente para Verde Limo Claro.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("text-sa-forest dark:text-sa-lichen", className)}
      role="img"
      aria-label="Sinergia Ambiental"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="100"
        cy="100"
        r="92"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.55"
      />
      {/* Folha A — superior, curva à direita */}
      <path
        d="M 100 22
           C 138 24, 172 50, 176 90
           C 178 122, 158 138, 124 132
           C 130 104, 118 64, 106 36
           C 104 30, 102 26, 100 22 Z"
        fill="currentColor"
      />
      {/* Folha B — inferior, curva à esquerda (espelho de A) */}
      <path
        d="M 100 178
           C 62 176, 28 150, 24 110
           C 22 78, 42 62, 76 68
           C 70 96, 82 136, 94 164
           C 96 170, 98 174, 100 178 Z"
        fill="currentColor"
      />
    </svg>
  );
}
