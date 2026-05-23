/**
 * Hash de senha via Web Crypto + PBKDF2-SHA256 — universal (Node 20+, Edge,
 * Workers, scripts CLI). Sem dependência de `next/headers`, então pode ser
 * importado pelo seed do Prisma rodando em tsx.
 *
 * Formato:  `pbkdf2$<iter>$<saltHex>$<hashHex>`
 */

// Cloudflare Workers limita PBKDF2 a 100.000 iterações. 100k é o teto da
// plataforma — abaixo do mínimo OWASP de 600k, mas suficiente para MVP até
// migrarmos para Argon2id via WASM ou hospedar o auth fora do edge.
const ITER = 100_000;
const KEYLEN = 32;
const SALTLEN = 16;
const encoder = new TextEncoder();

async function pbkdf2(password: string, salt: Uint8Array, iter: number) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt as BufferSource,
      iterations: iter,
      hash: "SHA-256",
    },
    key,
    KEYLEN * 8,
  );
  return new Uint8Array(bits);
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export async function hashPassword(plain: string): Promise<string> {
  const salt = new Uint8Array(SALTLEN);
  crypto.getRandomValues(salt);
  const hash = await pbkdf2(plain, salt, ITER);
  return `pbkdf2$${ITER}$${toHex(salt)}$${toHex(hash)}`;
}

export async function verifyPassword(
  plain: string,
  stored: string,
): Promise<boolean> {
  if (stored.startsWith("$2")) return false; // bcrypt legado — rejeita
  if (!stored.startsWith("pbkdf2$")) return false;
  const [, iterStr, saltHex, hashHex] = stored.split("$");
  const iter = Number(iterStr);
  if (!iter || !saltHex || !hashHex) return false;

  const candidate = await pbkdf2(plain, fromHex(saltHex), iter);
  const expected = fromHex(hashHex);

  if (candidate.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= candidate[i] ^ expected[i];
  }
  return diff === 0;
}
