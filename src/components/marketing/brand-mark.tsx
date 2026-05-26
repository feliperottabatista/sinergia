import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v8 oficial.
 *
 * Ajustes da v7 → v8 (feedback da titular):
 *   • Vela mais grossa (largura 18 px no viewBox, antes 8).
 *   • Folhas mais largas e com formato natural (ponta + corpo curvo +
 *     nervura central), não almond achatada.
 *   • Folha direita rotacionada 25° para cima — quebra a simetria
 *     conforme a imagem oficial.
 *   • Tick marks deslocados para DENTRO do vidro (eram externos).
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
      {/* Chama — teardrop sólida */}
      <path
        d="M 100 14 C 94 22, 94 32, 100 36 C 106 32, 106 22, 100 14 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Corpo da vela — mais grosso (18 px no viewBox) */}
      <path d="M 91 38 L 91 92 L 109 92 L 109 38" />
      <line x1="91" y1="38" x2="109" y2="38" />

      {/* Tarja/saucer — acompanha vela mais larga */}
      <rect
        x="78"
        y="94"
        width="44"
        height="8"
        rx="2"
        fill="currentColor"
        stroke="none"
      />

      {/* Folha esquerda — larga, formato natural com ponta e nervura */}
      <path
        d="M 78 80
           C 60 62, 38 60, 26 76
           C 36 92, 62 92, 78 80 Z"
      />
      <path
        d="M 26 76 C 44 78, 62 80, 78 80"
        strokeWidth="1.5"
      />

      {/* Folha direita — espelho, rotacionada 25° para cima */}
      <g transform="rotate(-25, 122, 80)">
        <path
          d="M 122 80
             C 140 62, 162 60, 174 76
             C 164 92, 138 92, 122 80 Z"
        />
        <path
          d="M 174 76 C 156 78, 138 80, 122 80"
          strokeWidth="1.5"
        />
      </g>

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
