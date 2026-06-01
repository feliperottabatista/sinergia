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

/**
 * Catálogo de serviços organizado pelas 8 categorias do CFT — Resolução
 * 110/2020. Manual de marca §10. Vocabulário em verbos permitidos
 * (executar, coordenar, monitorar, elaborar, emitir TRT, prestar assistência).
 */
const CATEGORIAS_CFT = [
  {
    n: 1,
    titulo: "Documentos técnico-legais",
    itens: [
      "Licenciamento ambiental (implantação e operação)",
      "EIA/RIMA — execução e coordenação",
      "PCA, RDA, RAS, RAPP",
      "Laudos e pareceres ambientais",
    ],
  },
  {
    n: 2,
    titulo: "Monitoramento & qualidade",
    itens: [
      "Coleta e interpretação de água, ar, solo e ruído",
      "Análises físico-químicas e microbiológicas",
      "Planos de amostragem e poluição visual",
    ],
  },
  {
    n: 3,
    titulo: "Efluentes & resíduos",
    itens: [
      "Operação de sistemas de tratamento de efluentes",
      "PGRS — Plano de Gerenciamento de Resíduos Sólidos",
      "Logística reversa e coleta seletiva",
      "Resíduos industriais e da construção civil",
    ],
  },
  {
    n: 4,
    titulo: "Conservação & educação",
    itens: [
      "Programas de educação ambiental",
      "Redução, reuso e reciclagem",
      "SGA / ISO 14001 — modelos de gestão",
    ],
  },
  {
    n: 5,
    titulo: "Recuperação de áreas",
    itens: [
      "Remediação de solos",
      "Restauração de APP e reflorestamento ecológico",
      "Prescrição de insumos para tratamento de água",
    ],
  },
  {
    n: 6,
    titulo: "Emissões atmosféricas",
    itens: [
      "Planos de gestão de emissões",
      "Relatórios de aspectos e impactos ambientais",
      "Controle setorial (siderurgia, cimentária, manufatura)",
    ],
  },
  {
    n: 7,
    titulo: "Perícia & consultoria",
    itens: [
      "Perícia perante órgãos públicos e setor privado",
      "Laudos de vistoria, avaliação e arbitramento",
      "Consultoria técnica continuada",
    ],
  },
  {
    n: 8,
    titulo: "Responsabilidade técnica",
    itens: [
      "Emissão de certificados de serviços ambientais",
      "Emissão de TRT por atividade sob responsabilidade",
    ],
    destaque: true,
  },
];

const POSICIONAMENTO = [
  {
    titulo: "Quem somos",
    texto: "Plataforma de consultoria ambiental assistida por IA.",
  },
  {
    titulo: "Para quem",
    texto:
      "Consultores, engenheiros ambientais, sanitaristas e escritórios técnicos.",
  },
  {
    titulo: "O que entregamos",
    texto:
      "Agentes especialistas, análise de documentos e construção assistida de estudos.",
  },
  {
    titulo: "Diferencial",
    texto:
      "Técnica regulatória brasileira + fluxo do consultor + modelos cuidadosamente roteados.",
  },
];

const VALORES = [
  "Ética",
  "Compromisso",
  "Inovação",
  "Transparência",
  "Respeito ao meio ambiente",
];

const PILARES = [
  {
    titulo: "Conformidade com elegância",
    descricao:
      "Atender o que a norma exige sem renunciar à beleza do entregável.",
  },
  {
    titulo: "Tempo do consultor é território nobre",
    descricao: "Toda decisão de produto reduz fricção e cliques.",
  },
  {
    titulo: "A IA apoia, o profissional responde",
    descricao:
      "Autonomia técnica preservada; responsabilidade humana sinalizada.",
  },
];

export default function EmpresaPage() {
  return (
    <div className="container py-20 max-w-5xl space-y-16">
      <header className="space-y-3 max-w-3xl">
        <div className="eyebrow">A empresa</div>
        <h1 className="display-lg">Sinergia Consultoria Ambiental Ltda.</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Microempresa de consultoria e assessoria técnica ambiental sediada em
          Florianópolis · Santa Catarina, fundada pela Técnica em Controle
          Ambiental{" "}
          <span className="text-foreground">Luana Cristina Alves Sales</span>.
          Operamos no escopo do CFT — Resolução 110/2020 — com responsabilização
          técnica via TRT.
        </p>
      </header>

      <section className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="eyebrow">Apresentação</div>
          <p className="leading-relaxed">
            Luana é Técnica em Controle Ambiental com registro no CRT, graduada
            em Ciências Naturais e cursando Engenharia Ambiental. Atua em
            licenciamento ambiental, elaboração de relatórios e laudos
            técnicos, com foco em recursos hídricos e tratamento de efluentes.
          </p>
          <p className="leading-relaxed">
            A Sinergia integra inovação e responsabilidade socioambiental para
            apoiar o cumprimento da legislação e a preservação dos recursos
            naturais. Inteligência artificial entra como instrumento — nunca
            como substituta da técnica e da responsabilidade humana.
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
          Promover o equilíbrio entre o desenvolvimento econômico e a
          preservação ambiental, oferecendo soluções técnicas e sustentáveis.
        </p>
      </section>

      <section className="space-y-5">
        <div className="space-y-2 max-w-3xl">
          <div className="eyebrow">Posicionamento</div>
          <h2 className="display-md">
            Onde a técnica regulatória encontra{" "}
            <span className="italic font-light text-sa-mata dark:text-sa-lichen">
              o fluxo do consultor.
            </span>
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-4">
          {POSICIONAMENTO.map((p) => (
            <div key={p.titulo} className="surface p-5">
              <div className="text-xs uppercase tracking-widest text-sa-mata dark:text-sa-lichen font-medium mb-2">
                {p.titulo}
              </div>
              <p className="text-sm leading-relaxed">{p.texto}</p>
            </div>
          ))}
        </div>
        <div className="surface p-6 mt-4 bg-sa-sand/40 dark:bg-card border-sa-sand">
          <div className="eyebrow">Frase-marca · claim</div>
          <p className="font-display text-2xl md:text-3xl leading-snug mt-2">
            Inteligência ambiental,{" "}
            <span className="italic text-sa-mata dark:text-sa-lichen">
              com a calma de quem entende o terreno.
            </span>
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="eyebrow">Pilares</div>
        <div className="grid gap-4 md:grid-cols-3">
          {PILARES.map((p) => (
            <div key={p.titulo} className="surface p-5">
              <div className="font-display text-xl text-sa-forest dark:text-sa-lichen">
                {p.titulo}
              </div>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {p.descricao}
              </p>
            </div>
          ))}
        </div>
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

      <section className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="eyebrow">Serviços por categoria · CFT 110/2020</div>
          <h2 className="display-md">Trinta serviços, oito categorias.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Catálogo de atuação ancorado nas atribuições do Técnico em Controle
            Ambiental — Lei 13.639/2018, Lei 5.524/1968 e Decreto 90.922/1985.
            Cada serviço gerado pela plataforma é vinculado a um TRT do
            profissional habilitado.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {CATEGORIAS_CFT.map((c) => {
            const destaque = "destaque" in c && c.destaque;
            return (
              <article
                key={c.n}
                className={
                  destaque
                    ? "rounded-md p-6 space-y-3 bg-sa-forest text-sa-paper dark:bg-sa-mata"
                    : "surface p-6 space-y-3 transition hover:border-sa-sage"
                }
              >
                <header className="flex items-baseline gap-3">
                  <span
                    className={`font-display text-3xl leading-none ${
                      destaque
                        ? "text-sa-lichen"
                        : "text-sa-mata dark:text-sa-lichen"
                    }`}
                  >
                    {String(c.n).padStart(2, "0")}
                  </span>
                  <h3
                    className={`font-display text-xl leading-tight ${
                      destaque ? "text-sa-paper" : "text-foreground"
                    }`}
                  >
                    {c.titulo}
                  </h3>
                </header>
                <ul
                  className={`space-y-1 text-sm leading-relaxed ${
                    destaque ? "text-sa-paper/85" : "text-muted-foreground"
                  }`}
                >
                  {c.itens.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span
                        className={destaque ? "text-sa-lichen" : "text-sa-sage"}
                      >
                        ·
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                {destaque && (
                  <p className="text-xs text-sa-lichen italic pt-2">
                    Responsabilidade técnica via TRT — destaque do escopo CFT.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="surface p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <ShieldCheck className="h-4 w-4 text-sa-mata dark:text-sa-lichen" />
          Escopo legal de atuação
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A Sinergia Consultoria Ambiental Ltda. atua exclusivamente no âmbito
          das atribuições legais do Técnico em Controle Ambiental, conforme
          regulamentação do Conselho Federal dos Técnicos Industriais (CFT) e
          do CRT regional — não realiza atividades privativas de engenheiros
          ou outros profissionais de nível superior. ME optante pelo Simples
          Nacional; CNAEs: 7490-1/99 (principal), 7120-1/00, 7020-4/00 e
          8599-6/04.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed italic">
          A inteligência artificial da Sinergia Ambiental apoia o trabalho do
          consultor — não substitui a análise, a assinatura e a
          responsabilidade técnica do profissional habilitado.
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
