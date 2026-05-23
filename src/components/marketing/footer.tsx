import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/marketing/brand-mark";

export function MarketingFooter() {
  return (
    <footer className="border-t border-sa-sand/60 bg-card/40">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <div className="font-display text-xl leading-none">
              Sinergia{" "}
              <span className="font-light text-muted-foreground">Ambiental</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Consultoria ambiental técnica com inteligência artificial. Equilíbrio
            entre desenvolvimento e preservação — sustentado pela técnica e
            pela conformidade.
          </p>
          <ul className="mt-5 space-y-2 text-xs text-muted-foreground">
            <li className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> Florianópolis · Santa Catarina
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" />
              <a href="mailto:salessluana@gmail.com" className="hover:text-foreground">
                salessluana@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" /> (61) 99131-2290
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-3.5 w-3.5" />
              <a
                href="https://instagram.com/sinergiaconsultoriaamb"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                @sinergiaconsultoriaamb
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Linkedin className="h-3.5 w-3.5" />
              <a
                href="https://www.linkedin.com/in/luana-sales-55813812b"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                Luana Sales
              </a>
            </li>
          </ul>
        </div>
        <FooterCol
          title="Plataforma"
          links={[
            { href: "/recursos", label: "Recursos" },
            { href: "/precos", label: "Planos" },
            { href: "/oferta", label: "Oferta especial" },
          ]}
        />
        <FooterCol
          title="Empresa"
          links={[
            { href: "/empresa", label: "Quem somos" },
            { href: "/contato", label: "Contato" },
            { href: "/faq", label: "Perguntas frequentes" },
            { href: "/manual-de-marca/", label: "Manual de marca" },
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            { href: "/contato", label: "Termos de uso" },
            { href: "/contato", label: "Política de privacidade" },
            { href: "/contato", label: "Política de retenção de dados" },
          ]}
        />
      </div>
      <div className="border-t border-sa-sand/60">
        <div className="container py-6 flex flex-col gap-2 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-foreground/80">
              Sinergia Consultoria Ambiental Ltda.
            </span>{" "}
            — ME optante pelo Simples Nacional. CNAE principal 7490-1/99.
          </div>
          <div className="italic">
            Atuação no escopo do Técnico em Controle Ambiental (CRT). A IA
            apoia — não substitui a assinatura do profissional habilitado.
          </div>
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
