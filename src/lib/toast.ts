/**
 * Toast lightweight — dispara eventos custom no `window`. O `<Toaster />`
 * monta um listener global e renderiza a fila visualmente.
 *
 * Uso:
 *   import { toast } from "@/lib/toast";
 *   toast.success("Estudo salvo");
 *   toast.error("Falha ao enviar arquivo");
 *   toast.info("Plano atualizado para Profissional");
 */

export type ToastVariant = "success" | "error" | "info" | "warning";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

export interface ToastItem extends Required<Omit<ToastInput, "description">> {
  id: string;
  description?: string;
  createdAt: number;
}

export const TOAST_EVENT = "sa:toast:add";
export const TOAST_DISMISS_EVENT = "sa:toast:dismiss";

function emit(input: ToastInput) {
  if (typeof window === "undefined") return;
  const detail: ToastItem = {
    id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: input.title,
    description: input.description,
    variant: input.variant ?? "info",
    duration: input.duration ?? 4500,
    createdAt: Date.now(),
  };
  window.dispatchEvent(new CustomEvent<ToastItem>(TOAST_EVENT, { detail }));
}

export const toast = {
  success: (title: string, description?: string) =>
    emit({ title, description, variant: "success" }),
  error: (title: string, description?: string) =>
    emit({ title, description, variant: "error", duration: 6000 }),
  info: (title: string, description?: string) =>
    emit({ title, description, variant: "info" }),
  warning: (title: string, description?: string) =>
    emit({ title, description, variant: "warning" }),
  show: emit,
  dismiss: (id: string) => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent<string>(TOAST_DISMISS_EVENT, { detail: id }));
  },
};
