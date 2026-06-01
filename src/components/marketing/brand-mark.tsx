import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Ambiental.
 *
 * Definição oficial (Manual de Marca v1.2 · §4.2):
 *   "Erlenmeyer com broto — ciência que faz crescer.
 *    Um erlenmeyer de fundo chato com um broto rompendo a rolha,
 *    abraçados por um círculo — ciência aplicada e natureza
 *    que crescem juntas."
 *
 * Esta implementação SVG é a marca v18 aprovada pela titular:
 *   • Broto sólido rompendo a rolha no topo.
 *   • Corpo cilíndrico estreito (rolha do frasco) contornado.
 *   • Anel sólido horizontal na base da rolha.
 *   • Duas folhas contornadas com nervura, emergindo das laterais.
 *     Folha direita rotacionada 25° para cima.
 *   • Gargalo curto abaixo do anel.
 *   • Frasco erlenmeyer com base arredondada.
 *   • Linha d'água + tick marks + bolhas no fundo.
 *
 * Lockups oficiais (Opção A negativa · Opção B positiva) disponíveis
 * em /public/brand/lockup-{negative,positive}.png para uso em capas e
 * documentos exportados.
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
      {/* Chama — teardrop sólida no topo */}
      <path
        d="M 100 12 C 96 18, 96 26, 100 28 C 104 26, 104 18, 100 12 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Corpo da vela — contornado, estreito */}
      <path d="M 93 30 L 93 88 L 107 88 L 107 30" />
      <line x1="93" y1="30" x2="107" y2="30" />

      {/* Anel/tarja sólido na base da vela */}
      <rect
        x="82"
        y="88"
        width="36"
        height="8"
        rx="2"
        fill="currentColor"
        stroke="none"
      />

      {/* Folha esquerda — emerge do meio da vela, ponta pra fora */}
      <path
        d="M 93 55
           C 80 42, 62 41, 56 54
           C 64 68, 84 68, 93 55 Z"
      />
      <path
        d="M 56 54 C 70 58, 84 58, 93 55"
        strokeWidth="1.5"
      />

      {/* Folha direita — espelho, rotacionada 25° para cima */}
      <g transform="rotate(-25, 107, 55)">
        <path
          d="M 107 55
             C 120 42, 138 41, 144 54
             C 136 68, 116 68, 107 55 Z"
        />
        <path
          d="M 144 54 C 130 58, 116 58, 107 55"
          strokeWidth="1.5"
        />
      </g>

      {/* Gargalo curto */}
      <line x1="93" y1="96" x2="93" y2="110" />
      <line x1="107" y1="96" x2="107" y2="110" />

      {/* Corpo cônico do frasco com base arredondada */}
      <path
        d="M 93 110
           L 52 168
           Q 50 180, 62 180
           L 138 180
           Q 150 180, 148 168
           L 107 110"
      />

      {/* Linha d'água ondulada */}
      <path
        d="M 58 158 C 72 154, 86 160, 100 156 C 114 152, 128 160, 142 158"
        strokeWidth="1.8"
      />

      {/* Tick marks dentro do vidro */}
      <line x1="64" y1="158" x2="72" y2="158" strokeWidth="1.8" />
      <line x1="128" y1="158" x2="136" y2="158" strokeWidth="1.8" />

      {/* Bolhas no fundo */}
      <circle cx="72" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="88" cy="173" r="2.2" strokeWidth="1.5" />
      <circle cx="112" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="128" cy="173" r="2.2" strokeWidth="1.5" />
    </svg>
  );
}
