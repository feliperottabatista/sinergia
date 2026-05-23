/**
 * Storage com dois adaptadores intercambiáveis:
 *
 *   - LocalDiskStorage   · dev local + Node tradicional (Vercel, Railway).
 *   - R2BucketAdapter    · Cloudflare Workers/Pages.
 *
 * A escolha acontece no getStorage() em runtime — se uma binding R2 estiver
 * disponível (passada via setR2Binding()), usa R2. Caso contrário, cai no
 * disco local.
 *
 * `fs` e `path` são importados dinamicamente para que o bundle do Workers
 * não tente carregá-los quando estiver rodando em R2-only.
 */

export interface Storage {
  put(userId: string, filename: string, data: Buffer): Promise<{ storagePath: string }>;
  read(storagePath: string): Promise<Buffer>;
  remove(storagePath: string): Promise<void>;
}

// ---------- Disco local ----------

class LocalDiskStorage implements Storage {
  private fs: typeof import("node:fs/promises") | null = null;
  private path: typeof import("node:path") | null = null;

  constructor(private root: string) {}

  private async ensureFs() {
    if (!this.fs) {
      // Esconde `node:fs/promises` e `node:path` do bundler do webpack — em
      // edge runtime nada disso é carregado. O Function constructor é
      // opaco para a análise estática que tenta resolver imports estáticos.
      const dynImport = new Function("m", "return import(m)") as (
        m: string,
      ) => Promise<unknown>;
      this.fs = (await dynImport("node:fs/promises")) as typeof import("node:fs/promises");
      this.path = (await dynImport("node:path")) as typeof import("node:path");
    }
    return { fs: this.fs!, path: this.path! };
  }

  private async resolve(rel: string) {
    const { path } = await this.ensureFs();
    const full = path.join(this.root, rel);
    if (!full.startsWith(path.resolve(this.root))) {
      throw new Error("Caminho inválido.");
    }
    return full;
  }

  async put(userId: string, filename: string, data: Buffer) {
    const { fs, path } = await this.ensureFs();
    const id = randomHex(16);
    const safeName = filename.replace(/[^\w.\-]+/g, "_").slice(0, 120);
    const rel = path.posix.join(userId, `${id}-${safeName}`);
    const full = await this.resolve(rel);
    await fs.mkdir(path.dirname(full), { recursive: true });
    await fs.writeFile(full, data);
    return { storagePath: rel };
  }

  async read(storagePath: string) {
    const { fs } = await this.ensureFs();
    const full = await this.resolve(storagePath);
    return fs.readFile(full);
  }

  async remove(storagePath: string) {
    const { fs } = await this.ensureFs();
    try {
      const full = await this.resolve(storagePath);
      await fs.unlink(full);
    } catch {
      // arquivo já removido
    }
  }
}

// ---------- Cloudflare R2 ----------

/**
 * Tipagem mínima da binding R2 — evita depender de @cloudflare/workers-types
 * em runtime, já que o adapter só roda quando a binding existe.
 */
interface R2Bucket {
  put(key: string, value: ArrayBuffer | ReadableStream | Blob): Promise<unknown>;
  get(key: string): Promise<{ arrayBuffer: () => Promise<ArrayBuffer> } | null>;
  delete(key: string): Promise<void>;
}

let cachedR2Binding: R2Bucket | null = null;

/**
 * Liga a binding R2 vinda do Cloudflare Pages (`platform.env.UPLOADS`).
 * Deve ser chamada no early middleware ou no início de cada handler.
 */
export function setR2Binding(binding: R2Bucket | null) {
  cachedR2Binding = binding;
  cached = null; // força recriação no próximo getStorage()
}

class R2BucketAdapter implements Storage {
  constructor(private bucket: R2Bucket) {}

  async put(userId: string, filename: string, data: Buffer) {
    const id = randomHex(16);
    const safeName = filename.replace(/[^\w.\-]+/g, "_").slice(0, 120);
    const key = `${userId}/${id}-${safeName}`;
    const ab = data.buffer.slice(
      data.byteOffset,
      data.byteOffset + data.byteLength,
    ) as ArrayBuffer;
    await this.bucket.put(key, ab);
    return { storagePath: key };
  }

  async read(storagePath: string) {
    const obj = await this.bucket.get(storagePath);
    if (!obj) throw new Error("Arquivo não encontrado no R2.");
    const ab = await obj.arrayBuffer();
    return Buffer.from(ab);
  }

  async remove(storagePath: string) {
    await this.bucket.delete(storagePath);
  }
}

// ---------- Factory ----------

let cached: Storage | null = null;

export function getStorage(): Storage {
  if (cached) return cached;

  if (cachedR2Binding) {
    cached = new R2BucketAdapter(cachedR2Binding);
    return cached;
  }

  const root = process.env.STORAGE_DIR ?? "./storage/uploads";
  const cwd = typeof process !== "undefined" && process.cwd ? process.cwd() : ".";
  const absRoot = root.startsWith("/") ? root : `${cwd}/${root.replace(/^\.\//, "")}`;
  cached = new LocalDiskStorage(absRoot);
  return cached;
}

/** Web Crypto · funciona em Node, Edge runtime e Workers. */
function randomHex(bytes: number): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function resetStorageCache() {
  cached = null;
}

export const SUPPORTED_MIME = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/csv",
  "text/plain",
]);

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;
