import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Consultoria Ambiental — v5 oficial.
 *
 * Composição:
 *   • Frasco erlenmeyer estilizado (silhueta cônica + gargalo + base reta)
 *     com linha de líquido e bolhas — laboratório técnico ambiental.
 *   • Rolha cônica no topo + tarja com duas folhas pontudas emergindo
 *     lateralmente — vida que nasce do trabalho técnico.
 *
 * Cores via currentColor — recolore para Verde Floresta no modo claro e
 * Verde Limo Claro no escuro automaticamente. Funciona em 16 px (silhueta
 * flask + folhas lê) e em 256 px (bolhas + linha d'água aparecem).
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
      {/* Folha esquerda */}
      <path
        d="M 100 52 C 78 42, 56 46, 50 62 C 54 76, 78 72, 100 56 Z"
        fill="currentColor"
        stroke="none"
      />
      {/* Folha direita */}
      <path
        d="M 100 52 C 122 42, 144 46, 150 62 C 146 76, 122 72, 100 56 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Rolha — cone pontudo */}
      <path
        d="M 100 42 L 90 92 L 110 92 Z"
        fill="currentColor"
        stroke="none"
      />

      {/* Tarja da rolha */}
      <rect
        x="84"
        y="92"
        width="32"
        height="7"
        rx="1.5"
        fill="currentColor"
        stroke="none"
      />

      {/* Gargalo */}
      <line x1="92" y1="99" x2="92" y2="112" />
      <line x1="108" y1="99" x2="108" y2="112" />

      {/* Corpo cônico do frasco */}
      <path d="M 92 112 L 52 180 L 148 180 L 108 112" />

      {/* Linha d'água */}
      <path
        d="M 66 158 C 76 152, 88 156, 100 154 C 112 152, 124 158, 134 156"
        strokeWidth="2"
      />

      {/* Bolhas */}
      <circle cx="76" cy="167" r="2.5" strokeWidth="1.8" />
      <circle cx="92" cy="170" r="2" strokeWidth="1.8" />
      <circle cx="112" cy="168" r="2.5" strokeWidth="1.8" />
      <circle cx="128" cy="170" r="2" strokeWidth="1.8" />
    </svg>
  );
}
