import Link from "next/link";
import { BrandMark } from "@/components/marketing/brand-mark";

export function MarketingFooter() {
  return (
    <footer className="border-t border-sa-sand/60 bg-card/40">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <div className="font-display text-xl leading-none">
              Sinergia <span className="font-light text-muted-foreground">Ambiental</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Consultoria ambiental com inteligência artificial — apoia o
            consultor, jamais substitui a análise e a responsabilidade técnica
            do profissional habilitado.
          </p>
          <p className="mt-4 text-xs text-muted-foreground/80">
            Florianópolis · Santa Catarina · atendendo todo o Brasil
          </p>
        </div>
        <FooterCol title="Plataforma" links={[
          { href: "/recursos", label: "Recursos" },
          { href: "/precos", label: "Planos" },
          { href: "/oferta", label: "Oferta especial" },
        ]} />
        <FooterCol title="Companhia" links={[
          { href: "/contato", label: "Contato" },
          { href: "/faq", label: "Perguntas frequentes" },
        ]} />
        <FooterCol title="Legal" links={[
          { href: "/contato", label: "Termos de uso" },
          { href: "/contato", label: "Política de privacidade" },
          { href: "/contato", label: "Política de retenção de dados" },
        ]} />
      </div>
      <div className="border-t border-sa-sand/60">
        <div className="container py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Sinergia Ambiental. Todos os direitos reservados.</div>
          <div className="italic">A IA apoia o consultor — não substitui a assinatura técnica responsável.</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="eyebrow">{title}</div>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
