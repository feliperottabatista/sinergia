import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Oferta especial" };

export default function OfferPage() {
  return (
    <div className="container py-20 sinergia-curve">
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <Badge variant="warning">Lançamento</Badge>
        <h1 className="display-xl">
          Três meses de Profissional
          <br />
          <span className="italic text-sa-mata dark:text-sa-lichen">
            pelo valor do Essencial
          </span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Cortesia da Sinergia Ambiental para quem se cadastrar durante a fase
          de lançamento. Sem fidelidade — basta criar a conta e escolher o
          plano Profissional no checkout. O desconto é aplicado automaticamente
          nos três primeiros ciclos.
        </p>
      </div>

      <div className="mx-auto max-w-3xl mt-12 grid gap-4 md:grid-cols-3">
        {[
          { title: "Agentes ilimitados", text: "Acesso a todos os agentes do catálogo Profissional." },
          { title: "Análise de arquivos", text: "Resumo, pontos críticos, checklist e chat contextual." },
          { title: "Suporte ativo", text: "Atendimento por email com SLA de 1 dia útil." },
        ].map((b) => (
          <div key={b.title} className="surface p-5">
            <div className="font-medium">{b.title}</div>
            <p className="text-sm text-muted-foreground mt-1">{b.text}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-3xl mt-12 surface p-6 text-sm space-y-3">
        <p className="font-medium">Regras da oferta</p>
        <ul className="list-disc pl-5 text-muted-foreground space-y-1">
          <li>Válida para novas contas cadastradas até 30 dias após o lançamento.</li>
          <li>Aplicada nos 3 primeiros ciclos de cobrança do plano Profissional.</li>
          <li>Após esse período, mantém-se a tabela de preços vigente.</li>
          <li>Cancelamento gratuito a qualquer momento.</li>
        </ul>
      </div>

      <div className="mt-10 flex justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/cadastrar?plan=profissional&oferta=lancamento">
            Resgatar oferta
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/precos">Comparar planos</Link>
        </Button>
      </div>
    </div>
  );
}
