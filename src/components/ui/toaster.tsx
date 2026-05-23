"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  X,
} from "lucide-react";
import {
  TOAST_DISMISS_EVENT,
  TOAST_EVENT,
  type ToastItem,
  type ToastVariant,
} from "@/lib/toast";
import { cn } from "@/lib/utils";

const VARIANT_META: Record<
  ToastVariant,
  { icon: React.ReactNode; ring: string; chip: string }
> = {
  success: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    ring: "border-sa-eagle/50",
    chip: "text-sa-eagle bg-sa-eagle/10",
  },
  error: {
    icon: <AlertOctagon className="h-4 w-4" />,
    ring: "border-sa-terracotta/60",
    chip: "text-sa-terracotta bg-sa-terracotta/10",
  },
  warning: {
    icon: <AlertTriangle className="h-4 w-4" />,
    ring: "border-sa-amber/60",
    chip: "text-sa-amber bg-sa-amber/10",
  },
  info: {
    icon: <Info className="h-4 w-4" />,
    ring: "border-sa-river/50",
    chip: "text-sa-river bg-sa-river/10",
  },
};

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const onAdd = (e: Event) => {
      const detail = (e as CustomEvent<ToastItem>).detail;
      setItems((prev) => [...prev, detail]);
      if (detail.duration > 0) {
        window.setTimeout(() => dismiss(detail.id), detail.duration);
      }
    };
    const onDismiss = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      dismiss(id);
    };
    window.addEventListener(TOAST_EVENT, onAdd);
    window.addEventListener(TOAST_DISMISS_EVENT, onDismiss);
    return () => {
      window.removeEventListener(TOAST_EVENT, onAdd);
      window.removeEventListener(TOAST_DISMISS_EVENT, onDismiss);
    };
  }, []);

  function dismiss(id: string) {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)]"
      role="region"
      aria-label="Notificações"
    >
      {items.map((t) => {
        const meta = VARIANT_META[t.variant];
        return (
          <div
            key={t.id}
            role="status"
            className={cn(
              "surface border-l-4 px-4 py-3 shadow-lg flex items-start gap-3 animate-slide-up",
              meta.ring,
            )}
          >
            <span
              className={cn(
                "h-7 w-7 rounded-full grid place-items-center shrink-0",
                meta.chip,
              )}
            >
              {meta.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{t.title}</div>
              {t.description && (
                <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {t.description}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="h-6 w-6 rounded-md text-muted-foreground hover:bg-secondary inline-flex items-center justify-center shrink-0"
              aria-label="Fechar notificação"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
