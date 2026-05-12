import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t bg-card/50">
      <div className="container py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="font-semibold">EcoConsultor IA</div>
          <p className="mt-2 text-sm text-muted-foreground max-w-xs">
            Copiloto técnico em consultoria ambiental — apoia o consultor,
            jamais substitui a análise e a responsabilidade do profissional habilitado.
          </p>
        </div>
        <FooterCol title="Produto" links={[
          { href: "/recursos", label: "Recursos" },
          { href: "/precos", label: "Preços" },
          { href: "/oferta", label: "Oferta especial" },
        ]} />
        <FooterCol title="Empresa" links={[
          { href: "/contato", label: "Contato" },
          { href: "/faq", label: "Perguntas frequentes" },
        ]} />
        <FooterCol title="Legal" links={[
          { href: "/contato", label: "Termos de uso" },
          { href: "/contato", label: "Política de privacidade" },
        ]} />
      </div>
      <div className="border-t">
        <div className="container py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} EcoConsultor IA. Conteúdo original.</div>
          <div>A IA não substitui parecer técnico de profissional habilitado.</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="text-sm font-medium">{title}</div>
      <ul className="mt-2 space-y-1.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
