import { cn } from "@/lib/utils";

/**
 * Símbolo da Sinergia Ambiental — duas formas foliares espelhadas dentro de um
 * círculo de respiração. Traço 1,5 pt, conforme manual de marca v1.0.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("text-sa-forest dark:text-sa-lichen", className)}
      role="img"
      aria-label="Sinergia Ambiental"
      fill="none"
    >
      <circle
        cx="24"
        cy="24"
        r="22.5"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M24 11c-5.5 4-9 9-9 14 0 5 4 9 9 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 37c5.5-4 9-9 9-14 0-5-4-9-9-9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 11v26"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.5"
        strokeDasharray="1 2"
      />
    </svg>
  );
}
