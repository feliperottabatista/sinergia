import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { ok, handleError } from "@/lib/api";

export const runtime = "edge";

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
