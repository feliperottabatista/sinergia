import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUserAPI } from "@/lib/session";
import { ok, fail, handleError } from "@/lib/api";
import { audit } from "@/lib/ai/logger";

export const runtime = "edge";

const schema = z.object({ plan: z.enum(["essencial", "profissional", "escala"]) });

export async function POST(req: NextRequest) {
  try {
    const user = await requireUserAPI();
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Plano inválido.");
    const plan = await prisma.plan.findUnique({ where: { slug: parsed.data.plan } });
    if (!plan) return fail(404, "Plano não encontrado.");
    await prisma.user.update({
      where: { id: user.id },
      data: { planId: plan.id },
    });
    await audit(user.id, "subscription.change", `plan:${plan.slug}`);
    return ok({ ok: true, plan: plan.slug });
  } catch (e) {
    return handleError(e);
  }
}
