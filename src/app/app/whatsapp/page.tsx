import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { WhatsAppContactForm } from "./contact-form";

export const runtime = "edge";

export const metadata = { title: "WhatsApp" };

export default async function WhatsAppPage() {
  const user = await requireUser();
  const [contacts, conversations, agents] = await Promise.all([
    prisma.whatsAppContact.findMany({
      where: { userId: user.id },
      orderBy: { lastSeenAt: { sort: "desc", nulls: "last" } },
      include: { defaultAgent: { select: { slug: true, name: true } } },
    }),
    prisma.whatsAppConversation.findMany({
      where: { contact: { userId: user.id } },
      orderBy: { updatedAt: "desc" },
      take: 20,
      include: {
        contact: { select: { name: true, phoneNumber: true } },
        agent: { select: { slug: true, name: true } },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { text: true, direction: true, createdAt: true },
        },
      },
    }),
    prisma.agent.findMany({ where: { isActive: true }, orderBy: { name: "asc" } }),
  ]);

  const configured = Boolean(
    process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_ACCESS_TOKEN,
  );

  return (
    <div className="space-y-10 max-w-6xl">
      <header className="space-y-2">
        <div className="eyebrow">Integração</div>
        <h1 className="display-lg">WhatsApp Business</h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          Clientes conversam direto com seus agentes especialistas pelo WhatsApp.
          O roteamento é automático por área (legislação, fauna, efluentes…) e
          cada conversa fica registrada aqui, com auditoria e consumo de tokens.
        </p>
      </header>

      <Card className={configured ? "border-sa-eagle/40" : "border-sa-amber/50 bg-sa-sand/30"}>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="font-display text-2xl font-medium">
              {configured ? "Conectado" : "Pendente de configuração"}
            </CardTitle>
            <CardDescription className="mt-1">
              {configured
                ? "Webhook receberá mensagens neste endpoint:"
                : "Defina as variáveis no .env e aponte o webhook da Meta para:"}{" "}
              <code className="font-mono text-xs">/api/whatsapp/webhook</code>
            </CardDescription>
          </div>
          <Badge variant={configured ? "success" : "warning"}>
            {configured ? "Ativo" : "Aguardando credenciais"}
          </Badge>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            Variáveis necessárias: <code className="font-mono">WHATSAPP_PHONE_NUMBER_ID</code>,{" "}
            <code className="font-mono">WHATSAPP_ACCESS_TOKEN</code>,{" "}
            <code className="font-mono">WHATSAPP_VERIFY_TOKEN</code>,{" "}
            <code className="font-mono">WHATSAPP_APP_SECRET</code>.
          </p>
          <p>
            Comandos suportados pelo cliente:{" "}
            <code className="font-mono">/agente {`<slug>`}</code> força um agente
            específico no atendimento.
          </p>
        </CardContent>
      </Card>

      <section className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="eyebrow">Contatos</div>
              <h2 className="display-md">Clientes conectados</h2>
            </div>
            <Badge variant="secondary">{contacts.length}</Badge>
          </div>
          {contacts.length === 0 ? (
            <div className="surface p-6 text-sm text-muted-foreground">
              Nenhum contato ainda. Cadastre um cliente à direita ou aguarde a
              primeira mensagem chegar pelo webhook.
            </div>
          ) : (
            <ul className="space-y-3">
              {contacts.map((c) => (
                <li key={c.id} className="surface p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">
                      {c.name ?? "Sem nome"}{" "}
                      <span className="text-muted-foreground font-mono text-xs ml-2">
                        {c.phoneNumber}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Agente padrão:{" "}
                      <span className="text-foreground">
                        {c.defaultAgent?.name ?? "Roteamento automático"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.optedIn ? (
                      <Badge variant="success">Opt-in</Badge>
                    ) : (
                      <Badge variant="warning">Sem opt-in</Badge>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <div className="eyebrow">Novo</div>
            <h2 className="display-md">Cadastrar contato</h2>
          </div>
          <WhatsAppContactForm
            agents={agents.map((a) => ({ slug: a.slug, name: a.name }))}
          />
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <div className="eyebrow">Histórico</div>
          <h2 className="display-md">Conversas recentes</h2>
        </div>
        {conversations.length === 0 ? (
          <div className="surface p-6 text-sm text-muted-foreground">
            Nenhuma conversa registrada ainda.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {conversations.map((c) => {
              const last = c.messages[0];
              return (
                <Link
                  key={c.id}
                  href={`/app/whatsapp/${c.id}`}
                  className="surface p-4 hover:border-sa-sage transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-medium">
                      {c.contact.name ?? c.contact.phoneNumber}
                    </div>
                    <Badge variant="secondary">{c.agent?.name ?? "—"}</Badge>
                  </div>
                  {last && (
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      <span className="text-xs uppercase tracking-wide mr-1">
                        {last.direction === "inbound" ? "Cliente" : "Agente"}:
                      </span>
                      {last.text}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <div className="text-xs text-muted-foreground italic border-t border-sa-sand/60 pt-4">
        Lembrete: respostas via WhatsApp são geradas com apoio de IA e devem ser
        revisadas pelo consultor habilitado antes de qualquer decisão técnica.
      </div>
    </div>
  );
}
