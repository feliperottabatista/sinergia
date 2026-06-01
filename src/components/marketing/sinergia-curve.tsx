import { cn } from "@/lib/utils";

/**
 * Curva da Sinergia — grafismo de assinatura definido no §7.4 do manual
 * de marca. Traço de 1 pt em Verde Sálvia (#7C9A6E), atravessando a parte
 * inferior das capas como assinatura editorial.
 *
 * Uso permitido:
 *   • Borda inferior do hero (decorative=false → preenche width 100%).
 *   • Divisor entre seções (variant="divider").
 *   • Marca d'água (className com opacity-10).
 *
 * Restrição: nunca como decoração interna de cards.
 */
export function SinergiaCurve({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "divider";
}) {
  if (variant === "divider") {
    return (
      <svg
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        aria-hidden
        className={cn("w-full text-sa-sage", className)}
      >
        <path
          d="M 0 12 C 200 0, 400 24, 600 12 S 1000 0, 1200 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("w-full text-sa-sage", className)}
    >
      <path
        d="M 0 70
           C 240 30, 480 110, 720 70
           S 1200 30, 1440 70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M 0 78
           C 240 38, 480 118, 720 78
           S 1200 38, 1440 78"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}
