import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v10 oficial.
 *
 * Composição correta (correção de interpretação):
 *   • UM ÚNICO tubo de ensaio / frasco volumétrico contínuo — topo
 *     arredondado, gargalo estreito e alto, transição em flange para
 *     o corpo cônico de base arredondada.
 *   • Duas folhas almond contornadas com nervura, emergindo das laterais
 *     do gargalo. Folha direita rotacionada 25° para cima.
 *   • Conteúdo interno: linha d'água ondulada, tick marks dentro do vidro,
 *     bolhas no fundo.
 *
 * Sem vela. Sem chama. Sem tarja separada. O frasco é íntegro.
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
      {/* Tubo de ensaio íntegro — topo + gargalo + corpo cônico + base */}
      <path
        d="M 91 16
           Q 100 12, 109 16
           L 109 92
           Q 109 100, 117 102
           L 144 168
           Q 146 178, 136 180
           L 64 180
           Q 54 178, 56 168
           L 83 102
           Q 91 100, 91 92
           Z"
      />

      {/* Folha esquerda — larga, formato natural, sai do gargalo */}
      <path
        d="M 91 60
           C 75 44, 50 42, 36 56
           C 48 74, 74 76, 91 60 Z"
      />
      <path
        d="M 36 56 C 54 60, 74 64, 91 60"
        strokeWidth="1.5"
      />

      {/* Folha direita — rotacionada 25° para cima */}
      <g transform="rotate(-25, 109, 60)">
        <path
          d="M 109 60
             C 125 44, 150 42, 164 56
             C 152 74, 126 76, 109 60 Z"
        />
        <path
          d="M 164 56 C 146 60, 126 64, 109 60"
          strokeWidth="1.5"
        />
      </g>

      {/* Linha d'água ondulada */}
      <path
        d="M 64 158 C 74 154, 86 160, 100 156 C 114 152, 124 160, 136 158"
        strokeWidth="1.8"
      />

      {/* Tick marks DENTRO do vidro */}
      <line x1="66" y1="158" x2="73" y2="158" strokeWidth="1.8" />
      <line x1="127" y1="158" x2="134" y2="158" strokeWidth="1.8" />

      {/* Bolhas contornadas */}
      <circle cx="74" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="90" cy="173" r="2.2" strokeWidth="1.5" />
      <circle cx="110" cy="170" r="2.8" strokeWidth="1.5" />
      <circle cx="126" cy="173" r="2.2" strokeWidth="1.5" />
    </svg>
  );
}
