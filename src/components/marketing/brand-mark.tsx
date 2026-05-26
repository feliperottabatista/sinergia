import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v12 oficial.
 *
 * Composição completa (correção: restaurar o tubo de ensaio / artefato
 * de laboratório que tinha sido cortado em v11):
 *
 *   • Tubo de ensaio elongado no topo (topo arredondado fechado, sem chama,
 *     corpo cilíndrico estreito) — representa o artefato/laboratório.
 *   • Anel sólido horizontal na base do tubo — preserva o "anel em volta".
 *   • Duas folhas largas saem das laterais do tubo, com a direita
 *     rotacionada 25° para cima.
 *   • Gargalo curto entre o anel e o corpo cônico.
 *   • Corpo cônico do frasco com base arredondada.
 *   • Linha d'água + tick marks dentro + bolhas no fundo.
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
      {/* Tubo de ensaio — topo arredondado fechado, corpo cilíndrico */}
      <path
        d="M 91 22
           Q 100 16, 109 22
           L 109 92
           L 91 92 Z"
      />

      {/* Folha esquerda — anchor 84,55 (subiu 4), 20% menor */}
      <path
        d="M 84 55
           C 73 45, 54 44, 44 53
           C 53 65, 72 66, 84 55 Z"
      />
      <path
        d="M 44 53 C 55 57, 70 57, 84 55"
        strokeWidth="1.5"
      />

      {/* Folha direita — anchor 116,55 (subiu 4), 20% menor, rotacionada 25° */}
      <g transform="rotate(-25, 116, 55)">
        <path
          d="M 116 55
             C 127 45, 146 44, 156 53
             C 147 65, 128 66, 116 55 Z"
        />
        <path
          d="M 156 53 C 145 57, 130 57, 116 55"
          strokeWidth="1.5"
        />
      </g>

      {/* Anel sólido na base do tubo */}
      <rect
        x="78"
        y="92"
        width="44"
        height="8"
        rx="2"
        fill="currentColor"
        stroke="none"
      />

      {/* Gargalo curto */}
      <line x1="92" y1="100" x2="92" y2="112" />
      <line x1="108" y1="100" x2="108" y2="112" />

      {/* Corpo cônico do frasco com base arredondada */}
      <path
        d="M 92 112
           L 52 168
           Q 50 180, 62 180
           L 138 180
           Q 150 180, 148 168
           L 108 112"
      />

      {/* Linha d'água */}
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
