"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bot,
  FileSearch,
  FolderTree,
  Library,
  MessageCircle,
  Settings,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/marketing/brand-mark";

export const NAV_ITEMS = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/agentes", label: "Agentes", icon: Bot },
  { href: "/app/arquivos", label: "Análise de arquivos", icon: FileSearch },
  { href: "/app/estudos", label: "Estudos ambientais", icon: FolderTree },
  { href: "/app/biblioteca", label: "Biblioteca", icon: Library },
  { href: "/app/whatsapp", label: "WhatsApp", icon: MessageCircle },
  { href: "/app/configuracoes", label: "Configurações", icon: Settings },
  { href: "/app/assinatura", label: "Assinatura", icon: CreditCard },
];

export function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sa-sand/60 bg-card/40">
      <div className="h-16 flex items-center px-5 border-b border-sa-sand/60">
        <Link href="/" className="flex items-center gap-2.5">
          <BrandMark className="h-7 w-7" />
          <div className="font-display text-lg leading-none">
            Sinergia{" "}
            <span className="font-light text-muted-foreground">Ambiental</span>
          </div>
        </Link>
      </div>
      <SidebarNav />
      <div className="p-4 text-[11px] leading-relaxed text-muted-foreground border-t border-sa-sand/60 italic">
        A IA apoia o consultor — não substitui a assinatura técnica responsável.
      </div>
    </aside>
  );
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 p-3 space-y-1">
      {NAV_ITEMS.map((it) => {
        const active = pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
              active
                ? "bg-sa-paper-soft text-sa-forest font-medium dark:bg-sa-mata/20 dark:text-sa-lichen"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {active && (
              <span
                className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-sa-lichen"
                aria-hidden
              />
            )}
            <it.icon className="h-4 w-4 shrink-0" />
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
