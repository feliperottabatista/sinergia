import { prisma } from "@/lib/prisma";
import { ok, handleError } from "@/lib/api";

export async function GET() {
  try {
    const plans = await prisma.plan.findMany({
      where: { isActive: true },
      orderBy: { priceCents: "asc" },
    });
    return ok({ plans });
  } catch (e) {
    return handleError(e);
  }
}
