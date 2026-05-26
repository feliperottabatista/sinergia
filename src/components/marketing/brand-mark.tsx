import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v7 oficial.
 *
 * Replica fielmente o logo enviado pela titular:
 *   • Chama pequena sólida no topo (vida, energia).
 *   • Vela contornada (corpo vertical estreito, hermeticidade).
 *   • Tarja/saucer sólida na base da vela (selo entre vela e frasco).
 *   • Duas folhas almond contornadas com nervura interna, emergindo
 *     horizontalmente da tarja (asas espalhadas, não caindo).
 *   • Frasco erlenmeyer com cantos arredondados na base.
 *   • Linha d'água ondulada + tick marks laterais (volume marcado).
 *   • Quatro bolhas contornadas no fundo.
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
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Chama — pequena teardrop sólida */}
      <path
        d="M 100 18 C 96 24, 96 30, 100 32 C 104 30, 104 24, 100 18 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Corpo da vela — retângulo vertical contornado */}
      <path d="M 96 34 L 96 92 L 104 92 L 104 34" />
      <line x1="96" y1="34" x2="104" y2="34" />

      {/* Tarja/saucer — sólido */}
      <rect
        x="82"
        y="94"
        width="36"
        height="7"
        rx="2"
        fill="currentColor"
        stroke="none"
      />

      {/* Folha esquerda — almond contornada, horizontal */}
      <path d="M 80 78 C 70 70, 56 70, 46 78 C 56 86, 70 86, 80 78 Z" />
      {/* Nervura esquerda */}
      <path d="M 46 78 C 56 80, 68 80, 80 78" strokeWidth="1.5" />

      {/* Folha direita — espelho */}
      <path d="M 120 78 C 130 70, 144 70, 154 78 C 144 86, 130 86, 120 78 Z" />
      {/* Nervura direita */}
      <path d="M 154 78 C 144 80, 132 80, 120 78" strokeWidth="1.5" />

      {/* Gargalo curto */}
      <path d="M 94 102 L 94 114" />
      <path d="M 106 102 L 106 114" />

      {/* Corpo do frasco — cônico com base arredondada */}
      <path
        d="M 94 114
           L 56 168
           Q 54 178, 64 180
           L 136 180
           Q 146 178, 144 168
           L 106 114"
      />

      {/* Linha d'água ondulada */}
      <path
        d="M 64 158 C 74 154, 86 160, 100 156 C 114 152, 124 160, 136 158"
        strokeWidth="1.8"
      />

      {/* Tick marks nas laterais */}
      <line x1="56" y1="158" x2="62" y2="158" strokeWidth="1.8" />
      <line x1="138" y1="158" x2="144" y2="158" strokeWidth="1.8" />

      {/* Bolhas contornadas */}
      <circle cx="74" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="90" cy="173" r="2.2" strokeWidth="1.5" />
      <circle cx="110" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="126" cy="173" r="2.2" strokeWidth="1.5" />
    </svg>
  );
}
