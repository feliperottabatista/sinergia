import Link from "next/link";
import { ArrowRight, Bot, FileSearch, FolderTree, Library, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AGENTS } from "@/lib/agents";
import { PLANS, formatBRL, FEATURE_LABELS } from "@/lib/plans";

const FEATURES = [
  {
    icon: Bot,
    title: "Catálogo de agentes especialistas",
    text:
      "Dez agentes com escopos distintos: legislação, meio físico, vegetação, fauna, ISO 14000, efluentes, GIS, negócios e revisor sênior.",
  },
  {
    icon: FileSearch,
    title: "Análise de arquivos",
    text:
      "Envie PDF, DOCX, CSV ou TXT e receba resumo executivo, pontos críticos, checklist e chat contextual sobre o documento.",
  },
  {
    icon: FolderTree,
    title: "Construtor de estudos",
    text:
      "Wizard estruturado por meio físico, biótico e socioeconômico. Geração assistida e exportação em Markdown e DOCX.",
  },
  {
    icon: Library,
    title: "Biblioteca técnica",
    text:
      "Resoluções CONAMA, instruções normativas IBAMA/ICMBio, normas ABNT, modelos e checklists organizados por tema.",
  },
  {
    icon: Sparkles,
    title: "Provedores de IA configuráveis",
    text:
      "Suporte a OpenAI e Anthropic com seleção por feature, tier de plano e preferência do agente. Cair em mock offline se faltar chave.",
  },
  {
    icon: ShieldCheck,
    title: "Auditoria e segregação",
    text:
      "Trilha de uso e auditoria por usuário, controle de uploads, separação de dados e disclaimer técnico em todas as saídas.",
  },
];

const FAQ = [
  {
    q: "A IA substitui o consultor habilitado?",
    a: "Não. O EcoConsultor IA é um copiloto. Toda saída requer revisão técnica e assinatura de profissional com habilitação para o tema (Eng., Biól., Geól., Adv., conforme o caso).",
  },
  {
    q: "Como funciona o gating por plano?",
    a: "Cada feature é mapeada para uma flag de plano. APIs e UI checam a flag e mostram o caminho de upgrade quando necessário.",
  },
  {
    q: "Quais arquivos posso enviar?",
    a: "PDF, DOCX, CSV e TXT, até 25 MB cada. O texto é extraído, resumido e indexado para chat contextual.",
  },
  {
    q: "Posso trocar de plano?",
    a: "Sim, a qualquer momento na página Assinatura. O acesso a features muda imediatamente.",
  },
  {
    q: "Onde meus arquivos ficam armazenados?",
    a: "Em storage segregado por usuário. Localmente em disco no ambiente de desenvolvimento; em produção, o adaptador suporta provedores de objeto.",
  },
];

const CASES = [
  { title: "Diagnóstico de RCA em 2 dias", text: "Equipe usou o construtor para estruturar diagnóstico de RCA de um aterro classe IIA com 60% menos tempo." },
  { title: "Revisão técnica de LO", text: "Agente Sênior identificou inconsistência em prazo de monitoramento de efluentes antes do protocolo." },
  { title: "Inventário florestal padronizado", text: "Agente de Vegetação propôs grade amostral e parâmetros consistentes para 4 áreas em Cerrado." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b">
        <div className="container py-20 grid gap-10 md:grid-cols-2 items-center">
          <div className="space-y-6 animate-fade-in">
            <Badge variant="secondary">Copiloto técnico ambiental</Badge>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              IA especializada em consultoria ambiental,
              <span className="text-primary"> do diagnóstico ao laudo</span>.
            </h1>
            <p className="text-lg text-muted-foreground max-w-prose">
              Reúne agentes especialistas, análise documental e construção
              assistida de estudos em uma única plataforma — pensada para a
              rotina do consultor brasileiro.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/cadastrar">
                  Começar grátis <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/precos">Ver planos</Link>
              </Button>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1 pt-2">
              <li>· 10 agentes com prompts e fontes próprias</li>
              <li>· Exporta Markdown e DOCX</li>
              <li>· Modo claro e escuro, em PT-BR</li>
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-md border bg-card shadow-xl p-6 space-y-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Agente de Legislação Ambiental
              </div>
              <div className="text-sm leading-relaxed">
                <p className="font-medium">Consultor:</p>
                <p>
                  Qual norma se aplica ao lançamento de efluente sanitário em
                  corpo de classe 2?
                </p>
                <p className="font-medium mt-3">Agente:</p>
                <p className="text-muted-foreground">
                  CONAMA 357/2005 (enquadramento) combinada com CONAMA 430/2011
                  (padrões de lançamento) — observar também norma estadual mais
                  restritiva. Indico ao Agente de Efluentes para dimensionamento.
                </p>
              </div>
              <div className="text-[11px] text-muted-foreground border-t pt-3">
                Resposta de exemplo. Em uso real, é sempre revisada por consultor habilitado.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposta de valor */}
      <section className="border-b">
        <div className="container py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { kpi: "10", label: "agentes técnicos especializados" },
              { kpi: "5", label: "modelos de estudo no construtor" },
              { kpi: "PT-BR", label: "interface, normas e referências brasileiras" },
            ].map((c) => (
              <div key={c.label} className="surface p-6">
                <div className="text-3xl font-semibold text-primary">{c.kpi}</div>
                <div className="text-sm text-muted-foreground mt-1">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funcionalidades */}
      <section id="recursos" className="border-b">
        <div className="container py-20 space-y-10">
          <header className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">Funcionalidades para a rotina técnica</h2>
            <p className="text-muted-foreground">
              Estruturado em torno do dia a dia do consultor — escopo, análise,
              redação e revisão.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Card key={f.title}>
                <CardHeader>
                  <f.icon className="h-5 w-5 text-primary" />
                  <CardTitle>{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{f.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Agentes (teaser) */}
      <section className="border-b">
        <div className="container py-20 space-y-10">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight">Catálogo de agentes</h2>
              <p className="text-muted-foreground">
                Cada agente tem prompt de sistema, fontes permitidas, exemplos
                de perguntas e limitações explícitas.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/cadastrar">Acessar catálogo completo</Link>
            </Button>
          </header>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {AGENTS.slice(0, 6).map((a) => (
              <Card key={a.slug}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{a.name}</CardTitle>
                    {a.isPremium && <Badge variant="warning">Premium</Badge>}
                  </div>
                  <CardDescription>{a.specialty}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">{a.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="precos" className="border-b">
        <div className="container py-20 space-y-10">
          <header className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">Planos</h2>
            <p className="text-muted-foreground">
              Comece pelo essencial e expanda conforme o porte das suas
              entregas. Mude de plano a qualquer momento.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((p, i) => (
              <Card key={p.slug} className={i === 1 ? "border-primary" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{p.name}</CardTitle>
                    {i === 1 && <Badge>Mais escolhido</Badge>}
                  </div>
                  <div className="text-3xl font-semibold mt-2">
                    {formatBRL(p.priceCents)}
                    <span className="text-sm font-normal text-muted-foreground">/mês</span>
                  </div>
                  <CardDescription>{p.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {Object.entries(p.features).map(([k, v]) => (
                    <div key={k} className={v ? "" : "text-muted-foreground line-through opacity-60"}>
                      · {FEATURE_LABELS[k as keyof typeof FEATURE_LABELS]}
                    </div>
                  ))}
                  <div className="pt-3">
                    <Button asChild className="w-full">
                      <Link href={`/cadastrar?plan=${p.slug}`}>Escolher {p.name}</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Casos / vídeos placeholder */}
      <section className="border-b">
        <div className="container py-20 space-y-10">
          <header className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">Casos de uso</h2>
            <p className="text-muted-foreground">
              Exemplos reais de fluxos onde o copiloto economiza horas técnicas.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-3">
            {CASES.map((c) => (
              <div key={c.title} className="surface p-6 space-y-3">
                <div
                  className="aspect-video rounded-md bg-gradient-to-br from-primary/30 to-primary/5 grid place-items-center text-primary/70"
                  aria-hidden
                >
                  ▶
                </div>
                <div className="font-medium">{c.title}</div>
                <p className="text-sm text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b">
        <div className="container py-20 grid gap-10 md:grid-cols-2">
          <div className="space-y-3 max-w-md">
            <h2 className="text-3xl font-semibold tracking-tight">Perguntas frequentes</h2>
            <p className="text-muted-foreground">
              O que normalmente as equipes técnicas perguntam antes de adotar.
            </p>
          </div>
          <dl className="space-y-4">
            {FAQ.map((f) => (
              <div key={f.q} className="surface p-5">
                <dt className="font-medium">{f.q}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA final */}
      <section>
        <div className="container py-20 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Pronto para acelerar a próxima entrega?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Crie sua conta gratuita, teste o catálogo de agentes e veja em
            poucos minutos como o EcoConsultor IA encaixa na sua operação.
          </p>
          <div className="flex justify-center gap-3">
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
