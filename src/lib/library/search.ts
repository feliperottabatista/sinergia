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
    take: filters.limit ?? 50,
  });
}

export async function listLibraryFacets() {
  const all = await prisma.libraryDocument.findMany({
    select: { agency: true, type: true, topic: true },
  });
  return {
    agencies: unique(all.map((d) => d.agency)),
    types: unique(all.map((d) => d.type)),
    topics: unique(all.map((d) => d.topic)),
  };
}

function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr)).sort();
}
