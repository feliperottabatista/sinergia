import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { verifySubscribeToken, verifyWebhookSignature } from "@/lib/whatsapp/verify";
import { handleInbound } from "@/lib/whatsapp/handler";

export const runtime = "edge";

/**
 * GET — verificação do webhook (handshake da Meta).
 * Meta envia hub.mode=subscribe + hub.verify_token + hub.challenge e espera
 * que devolvamos o challenge como texto puro.
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge") ?? "";

  if (mode === "subscribe" && verifySubscribeToken(token)) {
    return new NextResponse(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }
  return new NextResponse("forbidden", { status: 403 });
}

/**
 * POST — eventos de mensagem do Cloud API.
 * Verifica assinatura HMAC e despacha cada mensagem ao handler.
 */
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("x-hub-signature-256");
  if (!(await verifyWebhookSignature(raw, signature))) {
    return new NextResponse("invalid signature", { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return new NextResponse("invalid json", { status: 400 });
  }

  const owner = await resolveOwner();
  if (!owner) {
    // Sem dono configurado, ainda devolve 200 para a Meta não desistir do webhook.
    return NextResponse.json({ status: "no-owner" });
  }

  const messages = extractInboundMessages(payload);
  const results: { agentSlug: string; from: string }[] = [];

  for (const m of messages) {
    try {
      const r = await handleInbound(owner.id, m);
      results.push({ agentSlug: r.agentSlug, from: m.from });
    } catch (err) {
      console.error("[whatsapp] inbound failed", err);
    }
  }

  return NextResponse.json({ status: "ok", handled: results });
}

/**
 * Determina qual usuário do sistema é o dono das mensagens recebidas.
 * - Se WHATSAPP_OWNER_EMAIL está definido, usa esse usuário.
 * - Caso contrário, usa o primeiro ADMIN encontrado.
 *
 * Multi-tenant verdadeiro (cada usuário com seu próprio número Business) é
 * suportado via IntegrationCredential — fica para a fase de cobrança/orgs.
 */
async function resolveOwner() {
  const email = process.env.WHATSAPP_OWNER_EMAIL;
  if (email) {
    const u = await prisma.user.findUnique({ where: { email } });
    if (u) return u;
  }
  return prisma.user.findFirst({ where: { role: "ADMIN" } });
}

interface RawValue {
  messages?: {
    id: string;
    from: string;
    type: string;
    text?: { body: string };
  }[];
  contacts?: { profile?: { name?: string }; wa_id?: string }[];
}

function extractInboundMessages(payload: unknown) {
  const out: { from: string; text: string; wamid: string; contactName?: string }[] = [];
  const root = payload as {
    entry?: { changes?: { value?: RawValue }[] }[];
  };

  for (const entry of root.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value;
      if (!value?.messages) continue;
      const contactName = value.contacts?.[0]?.profile?.name;
      for (const m of value.messages) {
        if (m.type === "text" && m.text?.body) {
          out.push({
            from: m.from,
            text: m.text.body,
            wamid: m.id,
            contactName,
          });
        }
      }
    }
  }
  return out;
}
