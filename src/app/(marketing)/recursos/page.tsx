import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AGENTS, AGENT_AREAS } from "@/lib/agents";

export const metadata = { title: "Recursos" };

export default function FeaturesPage() {
  return (
    <div className="container py-16 space-y-14">
      <header className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">Recursos</h1>
        <p className="text-muted-foreground">
          Uma visão técnica completa do que está incluso na plataforma — e
          como cada módulo se conecta ao trabalho de consultoria.
        </p>
      </header>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Agentes especialistas</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {AGENTS.map((a) => (
            <Card key={a.slug}>
              <CardHeader>
                <CardTitle>{a.name}</CardTitle>
                <CardDescription>
                  {AGENT_AREAS.find((x) => x.value === a.area)?.label} · temp. {a.temperature}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted-foreground">{a.description}</p>
                <p>
                  <span className="font-medium">Fontes:</span>{" "}
                  <span className="text-muted-foreground">{a.allowedSources.join("; ")}</span>
                </p>
                <p>
                  <span className="font-medium">Limitações:</span>{" "}
                  <span className="text-muted-foreground">{a.limitations}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Análise de arquivos</h2>
        <ul className="grid gap-3 md:grid-cols-2 text-sm">
          <li className="surface p-4">Upload de PDF, DOCX, CSV e TXT (até 25 MB).</li>
          <li className="surface p-4">Extração de texto e sumarização executiva.</li>
          <li className="surface p-4">Identificação de pontos críticos com nível de risco.</li>
          <li className="surface p-4">Checklist de conformidade com referências normativas.</li>
          <li className="surface p-4">Comparação entre versões de um mesmo documento.</li>
          <li className="surface p-4">Chat contextual sobre o conteúdo do arquivo.</li>
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Construtor de estudos</h2>
        <p className="text-muted-foreground max-w-3xl">
          Wizard estruturado por etapas: identificação, localização, meio
          físico, biótico, socioeconômico, impactos, mitigação e conclusão. A
          plataforma redige rascunhos das seções a partir dos dados informados,
          sempre marcando lacunas como <em>[DADO A SER LEVANTADO]</em>.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Biblioteca técnica</h2>
        <p className="text-muted-foreground max-w-3xl">
          Resoluções CONAMA, instruções normativas IBAMA/ICMBio, leis federais
          relevantes (PNMA, Código Florestal, PNRH, Crimes Ambientais),
          normas ABNT e modelos internos. Filtros por órgão, tema e tipo.
        </p>
      </section>
    </div>
  );
}
