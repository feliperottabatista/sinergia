import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export interface Storage {
  put(userId: string, filename: string, data: Buffer): Promise<{ storagePath: string }>;
  read(storagePath: string): Promise<Buffer>;
  remove(storagePath: string): Promise<void>;
}

class LocalDiskStorage implements Storage {
  constructor(private root: string) {}

  private resolve(rel: string) {
    const full = path.join(this.root, rel);
    if (!full.startsWith(path.resolve(this.root))) {
      throw new Error("Caminho inválido.");
    }
    return full;
  }

  async put(userId: string, filename: string, data: Buffer) {
    const id = crypto.randomBytes(16).toString("hex");
    const safeName = filename.replace(/[^\w.\-]+/g, "_").slice(0, 120);
    const rel = path.posix.join(userId, `${id}-${safeName}`);
    const full = this.resolve(rel);
    await fs.mkdir(path.dirname(full), { recursive: true });
    await fs.writeFile(full, data);
    return { storagePath: rel };
  }

  async read(storagePath: string) {
    return fs.readFile(this.resolve(storagePath));
  }

  async remove(storagePath: string) {
    try {
      await fs.unlink(this.resolve(storagePath));
    } catch {
      // arquivo já removido
    }
  }
}

let cached: Storage | null = null;
export function getStorage(): Storage {
  if (cached) return cached;
  const root = path.resolve(process.cwd(), process.env.STORAGE_DIR ?? "./storage/uploads");
  cached = new LocalDiskStorage(root);
  return cached;
}

export const SUPPORTED_MIME = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/csv",
  "text/plain",
]);

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;
