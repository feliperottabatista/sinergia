/**
 * Cliente HTTP para o WhatsApp Business Cloud API (Meta).
 *
 * Usa as credenciais da variável WHATSAPP_PHONE_NUMBER_ID e WHATSAPP_ACCESS_TOKEN
 * por padrão — mas aceita override por chamada (útil quando cada usuário
 * tem seu próprio número/conta de Business via IntegrationCredential).
 *
 * Toda chamada é uma `fetch` com o Graph API v22.0.
 */

const GRAPH_VERSION = "v22.0";

export interface WhatsAppCredentials {
  phoneNumberId: string;
  accessToken: string;
}

export interface SendTextOptions {
  to: string; // E.164 sem o "+"
  text: string;
  previewUrl?: boolean;
}

export interface SendTextResult {
  wamid: string | null;
  raw: unknown;
}

export function whatsAppCredentialsFromEnv(): WhatsAppCredentials | null {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!phoneNumberId || !accessToken) return null;
  return { phoneNumberId, accessToken };
}

export async function sendText(
  creds: WhatsAppCredentials,
  opts: SendTextOptions,
): Promise<SendTextResult> {
  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${creds.phoneNumberId}/messages`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${creds.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: opts.to,
      type: "text",
      text: { body: opts.text, preview_url: opts.previewUrl ?? false },
    }),
  });

  if (!res.ok) {
    const raw = await res.text();
    throw new Error(`WhatsApp send failed (${res.status}): ${raw}`);
  }

  const raw = (await res.json()) as {
    messages?: { id: string }[];
  };
  return { wamid: raw.messages?.[0]?.id ?? null, raw };
}

/**
 * Normaliza um número para o formato esperado pelo Graph API (sem "+" e
 * sem espaços) e também devolve a versão "+DDI..." para gravação local.
 */
export function normalizePhone(input: string): { graph: string; e164: string } {
  const digits = input.replace(/\D/g, "");
  return { graph: digits, e164: `+${digits}` };
}
