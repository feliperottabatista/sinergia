"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/marketing/brand-mark";
import { SidebarNav } from "@/components/app/sidebar";
import { cn } from "@/lib/utils";

/**
 * Drawer de navegação para mobile. Trigger fica no topbar (`<MobileNavTrigger />`);
 * o drawer (`<MobileNavDrawer />`) escuta o evento `sa:mobile-nav:toggle` —
 * acoplamento por evento custom evita prop drilling em server components.
 */

const EVENT = "sa:mobile-nav:toggle";

export function MobileNavTrigger() {
  return (
    <button
      type="button"
      className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-sa-sand/60 text-foreground hover:bg-secondary"
      aria-label="Abrir navegação"
      onClick={() => window.dispatchEvent(new CustomEvent(EVENT))}
    >
      <Menu className="h-5 w-5" />
    </button>
  );
}

export function MobileNavDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setOpen((v) => !v);
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);

  // Fecha em mudança de rota
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Bloqueia scroll do body quando aberto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // ESC fecha
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      className={cn(
        "md:hidden fixed inset-0 z-50 transition-opacity",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-sa-charcoal/40 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <aside
        className={cn(
          "absolute left-0 top-0 bottom-0 w-72 bg-card border-r border-sa-sand/60 shadow-xl flex flex-col transition-transform",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-sa-sand/60">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <BrandMark className="h-7 w-7" />
            <div className="font-display text-lg leading-none">
              Sinergia <span className="font-light text-muted-foreground">Ambiental</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-9 w-9 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-secondary"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <SidebarNav onNavigate={() => setOpen(false)} />
        <div className="p-4 text-[11px] leading-relaxed text-muted-foreground border-t border-sa-sand/60 italic">
          A IA apoia o consultor — não substitui a assinatura técnica responsável.
        </div>
      </aside>
    </div>
  );
}
