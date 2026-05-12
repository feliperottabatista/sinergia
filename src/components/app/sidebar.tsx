"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bot,
  FileSearch,
  FolderTree,
  Library,
  Settings,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/agentes", label: "Agentes", icon: Bot },
  { href: "/app/arquivos", label: "Análise de Arquivos", icon: FileSearch },
  { href: "/app/estudos", label: "Estudos Ambientais", icon: FolderTree },
  { href: "/app/biblioteca", label: "Biblioteca", icon: Library },
  { href: "/app/configuracoes", label: "Configurações", icon: Settings },
  { href: "/app/assinatura", label: "Assinatura", icon: CreditCard },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col border-r bg-card/30">
      <div className="h-16 flex items-center px-5 border-b">
        <Link href="/" className="font-semibold flex items-center gap-2">
          <span className="inline-block h-6 w-6 rounded-sm bg-primary" />
          EcoConsultor
        </Link>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {items.map((it) => {
          const active = pathname.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <it.icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 text-[11px] text-muted-foreground border-t">
        A IA apoia o consultor — não substitui a responsabilidade técnica.
      </div>
    </aside>
  );
}
