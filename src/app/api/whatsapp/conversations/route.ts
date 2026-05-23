import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { requireUserAPI } from "@/lib/session";
import { handleError, ok } from "@/lib/api";

export const runtime = "edge";

export async function GET() {
  try {
    const user = await requireUserAPI();
    const conversations = await prisma.whatsAppConversation.findMany({
      where: { contact: { userId: user.id } },
      orderBy: { updatedAt: "desc" },
      take: 50,
      include: {
        contact: { select: { name: true, phoneNumber: true } },
        agent: { select: { slug: true, name: true } },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { text: true, direction: true, createdAt: true },
        },
      },
    });
    return ok({ conversations });
  } catch (e) {
    return handleError(e);
  }
}
