import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Ambiental — v3 (manual de marca v1.3)
 *
 * Uma ideia, uma forma:
 *
 *   • Uma folha confiante, sólida, ligeiramente assimétrica — ponta no topo
 *     direito, pecíolo embaixo à esquerda. Silhueta natural, sem clichê eco.
 *   • Uma nervura central em S, recortada da folha em tom Creme Papel.
 *     Lê-se de três formas simultâneas — a nervura natural da folha, a
 *     trilha de uma gota d'água escorrendo (recursos hídricos · efluentes,
 *     a especialidade da titular) e a inicial "S" da Sinergia.
 *
 * Sem círculo de respiração, sem elementos secundários. Funciona em 16 px
 * (a silhueta lê) e em 256 px (a nervura aparece como detalhe). Em modo
 * escuro a marca inteira recolore para Verde Limo Claro automaticamente.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-sa-forest dark:text-sa-lichen", className)}
      role="img"
      aria-label="Sinergia Ambiental"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Folha sólida — silhueta assimétrica */}
      <path
        d="M48 6
           C 57 9, 61 18, 60 28
           C 59 40, 52 51, 41 57
           C 33 60, 25 60, 21 56
           C 16 51, 14 43, 17 33
           C 22 19, 33 9, 48 6 Z"
        fill="currentColor"
      />

      {/* Nervura em S — folha + água + inicial */}
      <path
        d="M46 13
           C 35 22, 40 32, 31 40
           C 24 46, 22 52, 26 55"
        stroke="hsl(var(--sa-paper))"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
