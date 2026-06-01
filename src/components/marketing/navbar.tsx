import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandMark } from "@/components/marketing/brand-mark";

const links = [
  { href: "/", label: "Início" },
  { href: "/recursos", label: "Recursos" },
  { href: "/precos", label: "Planos" },
  { href: "/empresa", label: "Empresa" },
  { href: "/oferta", label: "Oferta" },
  { href: "/contato", label: "Contato" },
];

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-sa-sand/60 bg-background/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <BrandMark className="h-7 w-7" />
          <span className="font-display text-xl leading-none tracking-[0.04em]">
            Sinergia{" "}
            <span className="font-light italic text-muted-foreground">
              Ambiental
            </span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm">
            <Link href="/entrar">Entrar</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/cadastrar">Criar conta</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
