import { PrismaClient } from "@prisma/client";

/**
 * PrismaClient com seleção de driver em runtime:
 *
 *   - Em Node tradicional (Vercel · Railway · localhost): driver padrão TCP.
 *   - Em Cloudflare Workers/Pages: driver Neon serverless (HTTP/WebSocket),
 *     que é o único que funciona dentro do isolate do Workers.
 *
 * A escolha é automática:
 *   - Se `process.env.NEXT_RUNTIME === "edge"` OU `process.env.CF_PAGES === "1"`,
 *     usa o adapter Neon.
 *   - Caso contrário, usa o driver tradicional.
 *
 * O DATABASE_URL precisa ser uma string de conexão do Neon
 * (postgresql://...@*.neon.tech/...) para ambos os caminhos funcionarem.
 */

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function makeClient(): PrismaClient {
  const isEdgeRuntime =
    process.env.NEXT_RUNTIME === "edge" || process.env.CF_PAGES === "1";

  if (isEdgeRuntime) {
    /* eslint-disable @typescript-eslint/no-require-imports */
    const { Pool, neonConfig } = require("@neondatabase/serverless");
    const { PrismaNeon } = require("@prisma/adapter-neon");
    /* eslint-enable @typescript-eslint/no-require-imports */

    // No Workers o WebSocket é nativo. Em runtimes Node sem WS, ele cai pro
    // pacote `ws` automaticamente; em Workers nem chegamos aqui.
    if (typeof WebSocket === "undefined") {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      neonConfig.webSocketConstructor = require("ws");
    }

    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const adapter = new PrismaNeon(pool);
    return new PrismaClient({ adapter, log: ["error"] });
  }

  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? makeClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
