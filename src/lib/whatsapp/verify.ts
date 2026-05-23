import crypto from "node:crypto";

/**
 * Verifica a assinatura HMAC SHA-256 enviada pela Meta no header
 * X-Hub-Signature-256 (formato: "sha256=<hex>").
 *
 * Se WHATSAPP_APP_SECRET não estiver definido, a verificação devolve true
 * para permitir desenvolvimento local — mas em produção a variável é
 * obrigatória e tratada como tal pelo route handler.
 */
export function verifyWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
): boolean {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret) return process.env.NODE_ENV !== "production";
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) return false;

  const expected = crypto
    .createHmac("sha256", appSecret)
    .update(rawBody, "utf8")
    .digest("hex");

  const received = signatureHeader.slice("sha256=".length);
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(received, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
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
