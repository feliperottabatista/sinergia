export const metadata = { title: "Perguntas frequentes" };

const FAQ = [
  {
    q: "Em que diferimos de um chat genérico?",
    a: "Trazemos prompts especialistas com fontes brasileiras, fluxos pensados para o ciclo de licenciamento e gating por plano. Os agentes não respondem fora de escopo e sempre indicam o agente correto.",
  },
  {
    q: "Quem é o responsável técnico das saídas?",
    a: "Sempre o profissional habilitado que usa a plataforma. A IA gera rascunhos e análises; a assinatura técnica e o juízo final são do consultor (ART/ANT conforme área).",
  },
  {
    q: "Como vocês tratam dados sensíveis?",
    a: "Cada usuário tem dados segregados. Uploads ficam em storage do usuário, jamais expostos a outros. Logs trazem apenas metadados necessários para auditoria.",
  },
  {
    q: "Posso treinar agentes próprios?",
    a: "No roadmap. Hoje você customiza cada conversa por agente; em fases futuras a plataforma suportará prompts e bases de conhecimento próprias por empresa.",
  },
  {
    q: "Vocês emitem nota fiscal?",
    a: "Sim, via parceiro de pagamento. Detalhes ficam no plano e na assinatura.",
  },
  {
    q: "Existe versão para equipes?",
    a: "O plano Escala já contempla multiusuário; convites e RBAC entram em produção logo após o lançamento.",
  },
];

export default function FaqPage() {
  return (
    <div className="container py-20 max-w-3xl space-y-10">
      <header className="space-y-3">
        <div className="eyebrow">Antes de adotar</div>
        <h1 className="display-lg">Perguntas frequentes</h1>
        <p className="text-muted-foreground leading-relaxed">
          Selecionamos as dúvidas mais comuns das equipes técnicas. Para outros
          temas, escreva para nós na página de contato.
        </p>
      </header>
      <dl className="space-y-4">
        {FAQ.map((f) => (
          <details key={f.q} className="surface p-5 group">
            <summary className="cursor-pointer font-medium list-none flex items-center justify-between">
              <span>{f.q}</span>
              <span className="text-muted-foreground group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </dl>
    </div>
  );
}
