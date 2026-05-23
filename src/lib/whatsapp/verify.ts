/**
 * Verifica a assinatura HMAC SHA-256 enviada pela Meta no header
 * X-Hub-Signature-256 (formato: "sha256=<hex>").
 *
 * Usa Web Crypto (SubtleCrypto) — funciona em Node 20+, Edge runtime e
 * Cloudflare Workers sem depender de `node:crypto`.
 *
 * Se WHATSAPP_APP_SECRET não estiver definido, a verificação devolve true
 * para permitir desenvolvimento local — mas em produção a variável é
 * obrigatória e tratada como tal pelo route handler.
 */
export async function verifyWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
): Promise<boolean> {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret) return process.env.NODE_ENV !== "production";
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(appSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(rawBody));
  const expected = Array.from(new Uint8Array(sig), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");

  const received = signatureHeader.slice("sha256=".length);
  if (expected.length !== received.length) return false;

  // Comparação em tempo constante manual (Web Crypto não expõe timingSafeEqual).
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ received.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Verifica o token de subscription do webhook (passo inicial de configuração).
 * Meta envia ?hub.mode=subscribe&hub.verify_token=...&hub.challenge=...
 */
export function verifySubscribeToken(token: string | null): boolean {
  const expected = process.env.WHATSAPP_VERIFY_TOKEN;
  if (!expected) return false;
  return token === expected;
}
