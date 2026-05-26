import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v6 oficial.
 *
 * Composição (de cima para baixo):
 *   • Broto central — haste vertical com ponta afilada, simbolizando a vida
 *     que nasce do trabalho técnico.
 *   • Duas folhas laterais — emergem da base do broto, anguladas para cima
 *     e para fora (≈ 45°), almond-shape sólida.
 *   • Tarja horizontal — selo entre o broto e o gargalo.
 *   • Frasco erlenmeyer — gargalo curto, corpo cônico com base reta.
 *   • Linha d'água + 4 bolhas — laboratório técnico ambiental.
 *
 * Cores via currentColor: Verde Floresta no claro, Verde Limo Claro no escuro.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("text-sa-forest dark:text-sa-lichen", className)}
      role="img"
      aria-label="Sinergia Consultoria Ambiental"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Broto central — haste com ponta */}
      <path
        d="M 100 32 L 96 88 L 104 88 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Folha esquerda — sobe e abre pra fora */}
      <path
        d="M 96 78
           C 80 56, 56 50, 44 64
           C 56 78, 78 80, 96 78 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Folha direita — espelho */}
      <path
        d="M 104 78
           C 120 56, 144 50, 156 64
           C 144 78, 122 80, 104 78 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Tarja/selo */}
      <rect
        x="80"
        y="86"
        width="40"
        height="8"
        rx="2"
        fill="currentColor"
        stroke="none"
      />

      {/* Gargalo */}
      <line x1="94" y1="94" x2="94" y2="108" />
      <line x1="106" y1="94" x2="106" y2="108" />

      {/* Corpo cônico do frasco */}
      <path d="M 94 108 L 50 178 L 150 178 L 106 108" />

      {/* Linha d'água */}
      <path
        d="M 64 156 C 76 150, 88 156, 100 154 C 112 152, 124 158, 136 156"
        strokeWidth="2"
      />

      {/* Bolhas */}
      <circle cx="74" cy="167" r="2.5" strokeWidth="1.8" />
      <circle cx="90" cy="170" r="2" strokeWidth="1.8" />
      <circle cx="110" cy="168" r="2.5" strokeWidth="1.8" />
      <circle cx="126" cy="170" r="2" strokeWidth="1.8" />
    </svg>
  );
}
