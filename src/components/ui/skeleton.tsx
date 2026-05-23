import { cn } from "@/lib/utils";

/**
 * Bloco animado para placeholders de carregamento. Não recebe filhos —
 * cada uso desenha uma forma sólida que sinaliza "conteúdo vindo".
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-sa-sand/50 dark:bg-sa-mata/20",
        className,
      )}
      aria-hidden
    />
  );
}
