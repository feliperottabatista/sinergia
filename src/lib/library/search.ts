import { prisma } from "../prisma";

export interface LibraryFilters {
  q?: string;
  agency?: string;
  type?: string;
  topic?: string;
  limit?: number;
}

export async function searchLibrary(filters: LibraryFilters) {
  const where: Record<string, unknown> = {};
  if (filters.agency) where.agency = filters.agency;
  if (filters.type) where.type = filters.type;
  if (filters.topic) where.topic = filters.topic;
  if (filters.q && filters.q.trim()) {
    where.OR = [
      { title: { contains: filters.q, mode: "insensitive" } },
      { summary: { contains: filters.q, mode: "insensitive" } },
      { reference: { contains: filters.q, mode: "insensitive" } },
      { tags: { has: filters.q.toLowerCase() } },
    ];
  }
  return prisma.libraryDocument.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: filters.limit ?? 30,
    select: {
      id: true,
      title: true,
      agency: true,
      type: true,
      topic: true,
      reference: true,
      summary: true,
      tags: true,
    },
  });
}

/**
 * Facets — usa `distinct` no banco em vez de findMany + Set em JS sobre todos
 * os registros. Bem mais barato em CPU edge.
 */
export async function listLibraryFacets() {
  const [agencies, types, topics] = await Promise.all([
    prisma.libraryDocument.findMany({
      distinct: ["agency"],
      select: { agency: true },
      orderBy: { agency: "asc" },
    }),
    prisma.libraryDocument.findMany({
      distinct: ["type"],
      select: { type: true },
      orderBy: { type: "asc" },
    }),
    prisma.libraryDocument.findMany({
      distinct: ["topic"],
      select: { topic: true },
      orderBy: { topic: "asc" },
    }),
  ]);
  return {
    agencies: agencies.map((d) => d.agency),
    types: types.map((d) => d.type),
    topics: topics.map((d) => d.topic),
  };
}
