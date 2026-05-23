import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { requireUserAPI } from "@/lib/session";
import { fail, handleError, ok } from "@/lib/api";

export const runtime = "edge";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await requireUserAPI();
    const conversation = await prisma.whatsAppConversation.findFirst({
      where: { id: params.id, contact: { userId: user.id } },
      include: {
        contact: true,
        agent: { select: { slug: true, name: true } },
        messages: { orderBy: { createdAt: "asc" } },
      },
    });
    if (!conversation) return fail(404, "Conversa não encontrada.");
    return ok({ conversation });
  } catch (e) {
    return handleError(e);
  }
}
