import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUserAPI } from "@/lib/session";
import { fail, handleError, ok } from "@/lib/api";
import { normalizePhone } from "@/lib/whatsapp/client";

export const runtime = "edge";

const upsertSchema = z.object({
  phoneNumber: z.string().min(8),
  name: z.string().optional(),
  defaultAgentSlug: z.string().optional(),
  optedIn: z.boolean().optional(),
  notes: z.string().optional(),
});

export async function GET() {
  try {
    const user = await requireUserAPI();
    const contacts = await prisma.whatsAppContact.findMany({
      where: { userId: user.id },
      orderBy: { lastSeenAt: { sort: "desc", nulls: "last" } },
      include: {
        defaultAgent: { select: { slug: true, name: true } },
        _count: { select: { conversations: true } },
      },
    });
    return ok({ contacts });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireUserAPI();
    const parsed = upsertSchema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Dados inválidos para contato.");

    const { e164 } = normalizePhone(parsed.data.phoneNumber);
    let defaultAgentId: string | undefined;
    if (parsed.data.defaultAgentSlug) {
      const agent = await prisma.agent.findUnique({
        where: { slug: parsed.data.defaultAgentSlug },
      });
      if (!agent) return fail(404, "Agente padrão não encontrado.");
      defaultAgentId = agent.id;
    }

    const contact = await prisma.whatsAppContact.upsert({
      where: { userId_phoneNumber: { userId: user.id, phoneNumber: e164 } },
      create: {
        userId: user.id,
        phoneNumber: e164,
        name: parsed.data.name,
        defaultAgentId,
        notes: parsed.data.notes,
        optedIn: parsed.data.optedIn ?? false,
      },
      update: {
        name: parsed.data.name ?? undefined,
        defaultAgentId,
        notes: parsed.data.notes ?? undefined,
        optedIn: parsed.data.optedIn ?? undefined,
      },
    });

    return ok({ contact });
  } catch (e) {
    return handleError(e);
  }
}
