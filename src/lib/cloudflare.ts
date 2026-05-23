import { setR2Binding } from "@/lib/files/storage";

/**
 * Conecta a binding R2 do Cloudflare Pages ao adaptador de storage.
 * No-op em ambientes Node (Vercel, Railway, local).
 *
 * Chamar uma vez no início de qualquer rota que toca arquivos (upload, read,
 * delete). Reentrante — `setR2Binding` cacheia o resultado.
 */
export async function attachCloudflareBindings() {
  if (process.env.CF_PAGES !== "1") return;

  try {
    const mod = (await import(
      "@cloudflare/next-on-pages"
    )) as typeof import("@cloudflare/next-on-pages");
    const ctx = mod.getRequestContext();
    const uploads = (ctx.env as { UPLOADS?: unknown }).UPLOADS;
    if (uploads) {
      setR2Binding(uploads as Parameters<typeof setR2Binding>[0]);
    }
  } catch {
    // fora do contexto CF — segue com storage local
  }
}
