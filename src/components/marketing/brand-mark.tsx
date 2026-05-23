import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Ambiental — v2 (manual de marca v1.3)
 *
 * Construção: um único gesto em "S" desenhado com traço de espessura variável,
 * terminando em uma folha estilizada no topo e uma gota d'água na base.
 *
 * - Topo (folha) ............... vegetação · terra · estudo
 * - Base (gota) ................ recursos hídricos · efluentes · campo
 * - O S do meio ................ inicial de "Sinergia" + meandro de rio em mapa
 *
 * Sem círculo de respiração — a marca ganha presença solta, sustentada pela
 * própria geometria. Em fundos escuros, recolore para Verde Limo Claro.
 *
 * Variantes:
 * - `tone="solid"` (padrão): gesto único em Verde Floresta.
 * - `tone="duotone"`: a folha herda Verde Floresta e a gota Verde Sálvia,
 *   reforçando os dois focos da titular.
 */
export function BrandMark({
  className,
  tone = "solid",
}: {
  className?: string;
  tone?: "solid" | "duotone";
}) {
  const accent = tone === "duotone" ? "text-sa-sage" : "";
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-sa-forest dark:text-sa-lichen", className)}
      role="img"
      aria-label="Sinergia Ambiental"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Folha (terminal superior) — ponta para a direita, vinco interno */}
      <path
        d="M48 6
           C 56 8, 60 14, 58 22
           C 56 26, 52 28, 48 28
           C 44 22, 44 14, 48 6 Z"
        fill="currentColor"
      />
      <path
        d="M50 10 L 52 22"
        stroke="hsl(var(--sa-paper))"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Gesto principal em S — espessura cheia */}
      <path
        d="M48 18
           C 36 16, 24 18, 18 26
           C 13 32, 17 38, 28 40
           L 38 42
           C 49 44, 53 50, 48 56
           C 42 62, 28 62, 18 56"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Linha de contorno topográfico — sombreamento técnico sutil */}
      <path
        d="M50 22
           C 38 20, 28 22, 23 28"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Gota d'água (terminal inferior) — espelhada em relação à folha */}
      <g className={accent}>
        <path
          d="M16 58
             C 8 56, 4 50, 6 42
             C 8 38, 12 36, 16 36
             C 20 42, 20 50, 16 58 Z"
          fill={tone === "duotone" ? "currentColor" : "currentColor"}
        />
        <path
          d="M14 54 C 11 50, 11 46, 14 42"
          stroke="hsl(var(--sa-paper))"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>
    </svg>
  );
}
