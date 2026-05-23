import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const runtime = "edge";

export const metadata = { title: "Conversa WhatsApp" };

export default async function WhatsAppConversationPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await requireUser();
  const conversation = await prisma.whatsAppConversation.findFirst({
    where: { id: params.id, contact: { userId: user.id } },
    include: {
      contact: true,
      agent: { select: { name: true, slug: true } },
      messages: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!conversation) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <header className="space-y-2">
        <Link
          href="/app/whatsapp"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Voltar
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <div className="eyebrow">Conversa</div>
            <h1 className="display-md">
              {conversation.contact.name ?? conversation.contact.phoneNumber}
            </h1>
            <p className="text-sm text-muted-foreground font-mono">
              {conversation.contact.phoneNumber}
            </p>
          </div>
          <Badge variant="secondary">{conversation.agent?.name ?? "—"}</Badge>
        </div>
      </header>

      <div className="surface p-5 space-y-3">
        {conversation.messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[80%] rounded-md px-4 py-2 text-sm leading-relaxed",
              m.direction === "inbound"
                ? "bg-sa-sand/60 text-sa-charcoal dark:bg-sa-mata/20 dark:text-foreground"
                : "bg-sa-mata text-sa-paper ml-auto",
            )}
          >
            <div className="whitespace-pre-wrap">{m.text}</div>
            <div
              className={cn(
                "text-[10px] mt-1 opacity-70",
                m.direction === "outbound" ? "text-right" : "",
              )}
            >
              {new Date(m.createdAt).toLocaleString("pt-BR")}
              {m.status === "failed" && (
                <span className="ml-2 text-destructive">falha</span>
              )}
            </div>
          </div>
        ))}
        {conversation.messages.length === 0 && (
          <div className="text-sm text-muted-foreground">
            Sem mensagens ainda.
          </div>
        )}
      </div>
    </div>
  );
}
