import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Empresa" };

const SERVICOS = [
  "Licenciamento Ambiental Simplificado (LAS)",
  "Relatórios Ambientais Simplificados (RAS)",
  "Laudos e Pareceres Técnicos Ambientais",
  "PGRS — Plano de Gerenciamento de Resíduos Sólidos",
  "RAPP — Relatório Anual de Atividades Potencialmente Poluidoras",
  "Gestão e Monitoramento de Recursos Hídricos",
  "Estudos e Planos de Tratamento de Efluentes",
  "Educação ambiental e treinamentos internos",
];

const DIFERENCIAIS = [
  "Atendimento personalizado e soluções adaptadas à realidade de cada cliente.",
  "Atuação multidisciplinar e conhecimento técnico atualizado.",
  "Compromisso com inovação e tecnologias ambientais modernas.",
  "Foco em sustentabilidade e em conformidade legal.",
  "Experiência prática em laboratórios e em campo.",
];

const VALORES = [
  "Ética",
  "Compromisso",
  "Inovação",
  "Transparência",
  "Respeito ao meio ambiente",
];

export default function EmpresaPage() {
  return (
    <div className="container py-20 max-w-4xl space-y-14">
      <header className="space-y-3">
        <div className="eyebrow">Sobre nós</div>
        <h1 className="display-lg">Sinergia Consultoria Ambiental Ltda.</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
          Microempresa de consultoria e assessoria técnica ambiental sediada em
          Florianópolis · Santa Catarina, fundada pela Técnica em Controle
          Ambiental{" "}
          <span className="text-foreground">Luana Cristina Alves Sales</span>.
        </p>
      </header>

      <section className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="eyebrow">Apresentação</div>
          <p className="leading-relaxed">
            Luana é Técnica em Controle Ambiental com registro no CRT, graduada
            em Ciências Naturais e cursando Engenharia Ambiental. Possui
            experiência em licenciamento ambiental, elaboração de relatórios e
            laudos técnicos — com foco em recursos hídricos e tratamento de
            efluentes.
          </p>
          <p className="leading-relaxed">
            A Sinergia integra inovação e responsabilidade socioambiental para
            apoiar o cumprimento da legislação e a preservação dos recursos
            naturais. Inteligência artificial entra como instrumento de trabalho
            — nunca como substituta da técnica e da responsabilidade humana.
          </p>
        </div>

        <aside className="surface p-6 space-y-3 text-sm">
          <div className="eyebrow">Contato direto</div>
          <ul className="space-y-2 text-foreground/90">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              Florianópolis · SC
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a href="mailto:salessluana@gmail.com" className="hover:underline">
                salessluana@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <a
                href="https://wa.me/5561991312290"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                (61) 99131-2290
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-muted-foreground" />
              <a
                href="https://instagram.com/sinergiaconsultoriaamb"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                @sinergiaconsultoriaamb
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Linkedin className="h-4 w-4 text-muted-foreground" />
              <a
                href="https://www.linkedin.com/in/luana-sales-55813812b"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                LinkedIn de Luana Sales
              </a>
            </li>
          </ul>
        </aside>
      </section>

      <section className="space-y-4">
        <div className="eyebrow">Missão</div>
        <p className="display-md leading-snug max-w-3xl">
          Promover o equilíbrio entre o desenvolvimento econômico e a preservação
          ambiental, oferecendo soluções técnicas e sustentáveis.
        </p>
      </section>

      <section className="space-y-4">
        <div className="eyebrow">Valores</div>
        <div className="flex flex-wrap gap-2">
          {VALORES.map((v) => (
            <Badge key={v} variant="secondary" className="text-sm">
              {v}
            </Badge>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="eyebrow">Serviços oferecidos</div>
        <ul className="grid gap-2 md:grid-cols-2">
          {SERVICOS.map((s) => (
            <li key={s} className="surface p-3 text-sm">
              · {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <div className="eyebrow">Diferenciais técnicos</div>
        <ul className="space-y-2 text-sm leading-relaxed">
          {DIFERENCIAIS.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="text-sa-mata dark:text-sa-lichen">›</span>
              {d}
            </li>
          ))}
        </ul>
      </section>

      <section className="surface p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <ShieldCheck className="h-4 w-4 text-sa-mata dark:text-sa-lichen" />
          Escopo legal de atuação
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A Sinergia Consultoria Ambiental Ltda. atua exclusivamente no âmbito
          das atribuições legais do Técnico em Controle Ambiental, conforme
          regulamentação do Conselho Regional dos Técnicos Industriais (CRT) —
          não realizando atividades privativas de engenheiros ou outros
          profissionais de nível superior. ME optante pelo Simples Nacional;
          CNAEs: 7490-1/99 (principal), 7120-1/00, 7020-4/00 e 8599-6/04.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed italic">
          A plataforma de IA é oferecida como instrumento de trabalho a
          consultores ambientais — cabe a cada usuário garantir que suas saídas
          sejam revisadas e assinadas pelo profissional habilitado para o tema.
        </p>
      </section>

      <div className="text-center">
        <Link
          href="/contato"
          className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
        >
          Fale com a gente →
        </Link>
      </div>
    </div>
  );
}
