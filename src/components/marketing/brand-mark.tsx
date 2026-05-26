import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v11 oficial.
 *
 * Composição (sem vela, conforme imagem de referência atualizada):
 *   • Anel horizontal sólido no topo (o "anel" que a titular pediu preservar).
 *   • Duas folhas emergindo do anel, anguladas para cima e para fora —
 *     folha direita rotacionada 25° em relação à esquerda.
 *   • Gargalo curto e estreito abaixo do anel.
 *   • Corpo cônico do frasco com base arredondada.
 *   • Linha d'água ondulada + tick marks dentro do vidro + bolhas no fundo.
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
      {/* Folha esquerda — emerge do anel, sobe pra fora */}
      <path
        d="M 84 70
           C 68 52, 38 50, 22 66
           C 36 84, 68 86, 84 70 Z"
      />
      <path
        d="M 22 66 C 42 70, 66 72, 84 70"
        strokeWidth="1.5"
      />

      {/* Folha direita — rotacionada 25° para cima */}
      <g transform="rotate(-25, 116, 70)">
        <path
          d="M 116 70
             C 132 52, 162 50, 178 66
             C 164 84, 132 86, 116 70 Z"
        />
        <path
          d="M 178 66 C 158 70, 134 72, 116 70"
          strokeWidth="1.5"
        />
      </g>

      {/* Anel horizontal — sólido, ancora as folhas e marca o topo do frasco */}
      <rect
        x="80"
        y="70"
        width="40"
        height="8"
        rx="2"
        fill="currentColor"
        stroke="none"
      />

      {/* Gargalo curto e estreito */}
      <line x1="92" y1="78" x2="92" y2="92" />
      <line x1="108" y1="78" x2="108" y2="92" />

      {/* Corpo cônico do frasco com base arredondada */}
      <path
        d="M 92 92
           L 50 168
           Q 48 180, 60 180
           L 140 180
           Q 152 180, 150 168
           L 108 92"
      />

      {/* Linha d'água — atravessa o corpo */}
      <path
        d="M 56 158 C 70 154, 84 160, 100 156 C 116 152, 130 160, 144 158"
        strokeWidth="1.8"
      />

      {/* Tick marks dentro do vidro */}
      <line x1="62" y1="158" x2="70" y2="158" strokeWidth="1.8" />
      <line x1="130" y1="158" x2="138" y2="158" strokeWidth="1.8" />

      {/* Bolhas no fundo */}
      <circle cx="70" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="86" cy="173" r="2.2" strokeWidth="1.5" />
      <circle cx="114" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="130" cy="173" r="2.2" strokeWidth="1.5" />
    </svg>
  );
}
