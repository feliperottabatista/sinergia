import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/marketing/brand-mark";
import { SinergiaCurve } from "@/components/marketing/sinergia-curve";

export function MarketingFooter() {
  return (
    <footer className="border-t border-sa-sand/60 bg-card/40">
      <SinergiaCurve variant="divider" className="opacity-40 -mt-px" />
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <div className="font-display text-xl leading-none tracking-[0.04em]">
              Sinergia{" "}
              <span className="font-light italic text-muted-foreground">
                Ambiental
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
            <span className="italic text-foreground/80">
              Equilíbrio entre desenvolvimento e preservação.
            </span>
            <br />
            Consultoria ambiental técnica, com inteligência artificial — para a
            rotina do consultor brasileiro.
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
            { href: "/manual-de-marca", label: "Manual de marca" },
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
      <div className="border-t border-sa-sand/60 bg-sa-paper-soft/40 dark:bg-card/60">
        <div className="container py-5">
          <p className="text-xs italic leading-relaxed text-muted-foreground text-center max-w-3xl mx-auto">
            A inteligência artificial da Sinergia Ambiental apoia o trabalho do
            consultor — não substitui a análise, a assinatura e a
            responsabilidade técnica do profissional habilitado.
          </p>
        </div>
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
          <div>
            Atuação no escopo do{" "}
            <span className="text-foreground/80">
              Técnico em Controle Ambiental
            </span>
            {" "}(CRT) · Resp. técnica via TRT.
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
