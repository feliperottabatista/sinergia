import Link from "next/link";
import {
  ArrowRight,
  Bot,
  FileSearch,
  FolderTree,
  Library,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AGENTS } from "@/lib/agents";
import { PLANS, formatBRL, FEATURE_LABELS } from "@/lib/plans";
import { SinergiaCurve } from "@/components/marketing/sinergia-curve";

const ATRIBUTOS = [
  {
    titulo: "Técnica",
    descricao: "Precisão regulatória, vocabulário correto, fontes citadas.",
  },
  {
    titulo: "Serenidade",
    descricao: "Tom calmo, ausência de alarmismo, respiros visuais amplos.",
  },
  {
    titulo: "Confiança",
    descricao: "Consistência em todas as superfícies, sem ruído.",
  },
  {
    titulo: "Natureza",
    descricao: "Paleta vegetal, paisagem, materialidade orgânica.",
  },
  {
    titulo: "Inteligência",
    descricao: "Interface limpa, decisões por dado, IA como copiloto.",
  },
];

const FEATURES = [
  {
    icon: Bot,
    title: "Catálogo de agentes especialistas",
    text:
      "Dez copilotos com escopo definido: legislação, meio físico, vegetação, fauna, ISO 14000, efluentes, GIS, negócios e revisor sênior.",
  },
  {
    icon: FileSearch,
    title: "Análise técnica de documentos",
    text:
      "Envie PDF, DOCX, CSV ou TXT — receba resumo executivo, pontos críticos, checklist e converse com o documento em linguagem natural.",
  },
  {
    icon: FolderTree,
    title: "Construtor de estudos",
    text:
      "Modelos para LAS, RAS, RCA, PCA e EIA/RIMA, com coleta estruturada de meio físico, biótico e socioeconômico. Exporta Markdown e DOCX.",
  },
  {
    icon: Library,
    title: "Biblioteca técnica viva",
    text:
      "Resoluções CONAMA, instruções normativas IBAMA/ICMBio, normas ABNT, modelos e checklists organizados por órgão, tema e tipo.",
  },
  {
    icon: Sparkles,
    title: "Provedores de IA plugáveis",
    text:
      "OpenAI, Anthropic e fallback offline. Seleção por feature, tier do plano e preferência do agente — sem aprisionamento tecnológico.",
  },
  {
    icon: ShieldCheck,
    title: "Auditoria e segregação",
    text:
      "Trilha de uso e auditoria por usuário, controle de uploads, isolamento de dados e o disclaimer técnico em todas as saídas.",
  },
];

const FAQ = [
  {
    q: "A IA substitui o consultor habilitado?",
    a: "Não. A Sinergia Ambiental é copiloto. Toda saída requer revisão técnica e assinatura de profissional com habilitação para o tema — engenheiro ambiental, biólogo, geólogo, advogado, conforme o caso.",
  },
  {
    q: "Como funciona o gating por plano?",
    a: "Cada recurso é mapeado para uma flag de plano. Backend e interface checam a flag e mostram o caminho de upgrade quando necessário, sem bloquear o trabalho em andamento.",
  },
  {
    q: "Quais arquivos posso enviar?",
    a: "PDF, DOCX, CSV e TXT, até 25 MB cada. O texto é extraído, sumarizado e indexado para chat contextual. Versões anteriores podem ser comparadas lado a lado.",
  },
  {
    q: "Posso trocar de plano?",
    a: "Sim, a qualquer momento na página Assinatura. O acesso a recursos muda imediatamente — sem perda de histórico.",
  },
  {
    q: "Onde meus arquivos ficam armazenados?",
    a: "Em storage segregado por usuário. No desenvolvimento, em disco local; em produção, o adaptador suporta provedores de objeto (S3, GCS, R2).",
  },
  {
    q: "A plataforma é só para Santa Catarina?",
    a: "Não. Foi pensada do zero para todo o Brasil — com profundidade adicional para o contexto catarinense, onde nasceu.",
  },
];

const CASES = [
  {
    title: "RAPP em um turno",
    text:
      "Consultora estruturou o Relatório Anual de Atividades Potencialmente Poluidoras de um cliente do setor de alimentos em uma manhã, com checklist gerado a partir do histórico do ano anterior.",
  },
  {
    title: "Revisão técnica de LO",
    text:
      "Agente Sênior identificou inconsistência em prazo de monitoramento de efluentes antes do protocolo, evitando exigência do órgão licenciador.",
  },
  {
    title: "Inventário florestal padronizado",
    text:
      "Agente de Vegetação propôs grade amostral e parâmetros consistentes para quatro áreas em Cerrado, alinhados a IN ICMBio vigente.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="sinergia-curve border-b border-sa-sand/60 relative overflow-hidden">
        <div className="container py-24 grid gap-12 md:grid-cols-2 items-center">
          <div className="space-y-7 animate-fade-in">
            <div className="eyebrow">Sinergia Ambiental · plataforma técnica com IA</div>
            <h1 className="display-xl text-balance">
              Inteligência ambiental,
              <br />
              <span className="italic text-sa-mata dark:text-sa-lichen">
                com a calma de quem entende o terreno.
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-prose leading-relaxed">
              Agentes especialistas, análise de documentos técnicos e construção
              assistida de estudos ambientais — em uma única plataforma. Pensada
              para o ciclo de trabalho do consultor brasileiro, com a
              profundidade técnica de quem trabalha em Santa Catarina.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/cadastrar">
                  Começar agora <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/precos">Conhecer planos</Link>
              </Button>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1.5 pt-2">
              <li>· Dez agentes com prompts, fontes e limitações próprias</li>
              <li>· Estudos exportados em Markdown e DOCX prontos para revisão</li>
              <li>· Interface em PT-BR, modo claro e escuro</li>
            </ul>
          </div>

          <div className="relative">
            <div className="rounded-xl border border-sa-sand bg-card/95 shadow-[0_24px_60px_-30px_hsl(var(--sa-forest)/0.35)] p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div className="eyebrow">Agente de Legislação Ambiental</div>
                <Badge variant="secondary">Demonstração</Badge>
              </div>
              <div className="space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="font-medium">Consultora</p>
                  <p className="text-foreground/90">
                    Qual norma se aplica ao lançamento de efluente sanitário em
                    corpo classe 2 em Santa Catarina?
                  </p>
                </div>
                <div>
                  <p className="font-medium">Agente</p>
                  <p className="text-muted-foreground">
                    CONAMA 357/2005 (enquadramento) combinada com CONAMA 430/2011
                    (padrões de lançamento), observando ainda a Lei estadual
                    14.675/2009 e o regramento do IMA para o corpo receptor. Para
                    dimensionamento, encaminho ao Agente de Efluentes.
                  </p>
                </div>
              </div>
              <div className="text-[11px] text-muted-foreground border-t border-sa-sand/60 pt-3 italic">
                Resposta de exemplo. Em uso real, é sempre revisada por
                profissional habilitado.
              </div>
            </div>
          </div>
        </div>
        <SinergiaCurve className="absolute bottom-0 left-0 right-0 h-16 opacity-60" />
      </section>

      {/* Manifesto + atributos (§1.1 e §1.2 do manual) */}
      <section className="border-b border-sa-sand/60 bg-sa-paper-soft/40 dark:bg-card/30">
        <div className="container py-24 grid gap-14 lg:grid-cols-[1.1fr_1.4fr] items-start">
          <div className="space-y-5">
            <div className="eyebrow">Manifesto</div>
            <blockquote className="font-display text-2xl md:text-3xl leading-snug text-foreground/90 border-l-2 border-sa-mata dark:border-sa-lichen pl-5 italic">
              Há um ponto em que a norma encontra o ecossistema, e a decisão
              técnica encontra a paisagem.
              <br />
              <span className="not-italic block mt-3 text-foreground">
                A Sinergia Ambiental nasce nesse encontro.
              </span>
            </blockquote>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Conduzimos estudos, pareceres, licenciamentos e monitoramentos com
              a precisão de quem entende o regramento e o cuidado de quem
              entende o território. Trabalhamos com inteligência artificial como
              instrumento — nunca como substituto do Termo de Responsabilidade
              Técnica.
            </p>
          </div>
          <div className="space-y-5">
            <div className="eyebrow">Cinco atributos da marca</div>
            <dl className="grid gap-3 sm:grid-cols-2">
              {ATRIBUTOS.map((a) => (
                <div
                  key={a.titulo}
                  className="surface p-5 transition hover:border-sa-sage"
                >
                  <dt className="font-display text-xl text-sa-forest dark:text-sa-lichen">
                    {a.titulo}
                  </dt>
                  <dd className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    {a.descricao}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Funcionalidades */}
      <section id="recursos" className="border-b border-sa-sand/60">
        <div className="container py-24 space-y-12">
          <header className="max-w-2xl space-y-3">
            <div className="eyebrow">Plataforma</div>
            <h2 className="display-lg">Funcionalidades para a rotina técnica</h2>
            <p className="text-muted-foreground leading-relaxed">
              Estruturada em torno do dia a dia do consultor — escopo, análise,
              redação, revisão e arquivamento.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Card key={f.title} className="border-sa-sand/70 transition hover:border-sa-sage">
                <CardHeader>
                  <f.icon className="h-5 w-5 text-sa-mata dark:text-sa-lichen" />
                  <CardTitle className="font-display text-2xl font-medium">
                    {f.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Agentes (teaser) */}
      <section className="border-b border-sa-sand/60 bg-sa-paper-soft/40 dark:bg-card/30">
        <div className="container py-24 space-y-12">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <div className="eyebrow">Copilotos</div>
              <h2 className="display-lg">Catálogo de agentes</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cada agente tem prompt de sistema, fontes permitidas, exemplos de
                perguntas e limitações explícitas — desenhados em PT-BR técnico.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/cadastrar">Acessar catálogo completo</Link>
            </Button>
          </header>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AGENTS.slice(0, 6).map((a) => (
              <Card key={a.slug} className="border-sa-sand/70">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-display text-2xl font-medium">
                      {a.name}
                    </CardTitle>
                    {a.isPremium && <Badge variant="warning">Premium</Badge>}
                  </div>
                  <CardDescription>{a.specialty}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {a.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="precos" className="border-b border-sa-sand/60">
        <div className="container py-24 space-y-12">
          <header className="max-w-2xl space-y-3">
            <div className="eyebrow">Planos</div>
            <h2 className="display-lg">Comece pelo essencial. Cresça sem fricção.</h2>
            <p className="text-muted-foreground leading-relaxed">
              Três planos, sem letras miúdas. Mude a qualquer momento e mantenha
              todo o histórico.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-3">
            {PLANS.map((p, i) => (
              <Card
                key={p.slug}
                className={
                  i === 1
                    ? "border-sa-mata ring-1 ring-sa-mata/40 shadow-lg"
                    : "border-sa-sand/70"
                }
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-display text-2xl font-medium">
                      {p.name}
                    </CardTitle>
                    {i === 1 && <Badge>Mais escolhido</Badge>}
                  </div>
                  <div className="font-display text-4xl mt-3">
                    {formatBRL(p.priceCents)}
                    <span className="text-sm font-sans font-normal text-muted-foreground">
                      /mês
                    </span>
                  </div>
                  <CardDescription className="mt-2">
                    {p.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {Object.entries(p.features).map(([k, v]) => (
                    <div
                      key={k}
                      className={
                        v
                          ? ""
                          : "text-muted-foreground line-through opacity-60"
                      }
                    >
                      · {FEATURE_LABELS[k as keyof typeof FEATURE_LABELS]}
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button asChild className="w-full">
                      <Link href={`/cadastrar?plan=${p.slug}`}>
                        Escolher {p.name}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Casos de uso */}
      <section className="border-b border-sa-sand/60">
        <div className="container py-24 space-y-12">
          <header className="max-w-2xl space-y-3">
            <div className="eyebrow">Em campo</div>
            <h2 className="display-lg">Casos de uso</h2>
            <p className="text-muted-foreground leading-relaxed">
              Fluxos típicos em que o copiloto economiza horas técnicas sem abrir
              mão do rigor.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-3">
            {CASES.map((c) => (
              <div
                key={c.title}
                className="surface p-7 space-y-4 transition hover:border-sa-sage"
              >
                <div
                  className="aspect-video rounded-md bg-gradient-to-br from-sa-mata/30 via-sa-sage/20 to-sa-paper grid place-items-center text-sa-mata/70 dark:text-sa-lichen"
                  aria-hidden
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-9 w-9"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="font-display text-xl">{c.title}</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-sa-sand/60">
        <div className="container py-24 grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-3 max-w-md">
            <div className="eyebrow">Antes de adotar</div>
            <h2 className="display-lg">Perguntas frequentes</h2>
            <p className="text-muted-foreground leading-relaxed">
              O que normalmente as equipes técnicas perguntam antes de incluir a
              plataforma no fluxo de trabalho.
            </p>
          </div>
          <dl className="space-y-4">
            {FAQ.map((f) => (
              <div key={f.q} className="surface p-6">
                <dt className="font-medium">{f.q}</dt>
                <dd className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA final */}
      <section className="sinergia-curve">
        <div className="container py-24 text-center space-y-7">
          <div className="eyebrow">Próximo passo</div>
          <h2 className="display-lg max-w-3xl mx-auto">
            Pronto para que a próxima entrega tenha a mesma técnica em menos tempo?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Crie sua conta, teste o catálogo de agentes e veja em poucos minutos
            como a Sinergia Ambiental encaixa na sua operação — do diagnóstico
            ao laudo.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/cadastrar">Criar conta</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/oferta">Ver oferta especial</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
