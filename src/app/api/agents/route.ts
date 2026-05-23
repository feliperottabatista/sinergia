import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { ok, handleError } from "@/lib/api";
import { requireUserAPI } from "@/lib/session";

export const runtime = "edge";

export async function GET() {
  try {
    await requireUserAPI();
    const agents = await prisma.agent.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        specialty: true,
        area: true,
        isPremium: true,
        exampleQuestions: true,
      },
    });
    return ok({ agents });
  } catch (e) {
    return handleError(e);
  }
}
