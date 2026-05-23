import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession, hashPassword } from "@/lib/auth";
import { ok, fail, handleError } from "@/lib/api";
import { audit } from "@/lib/ai/logger";

export const runtime = "edge";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  plan: z.enum(["essencial", "profissional", "escala"]).default("essencial"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return fail(400, "Dados inválidos: " + parsed.error.issues.map((i) => i.message).join("; "));
    }
    const { name, email, password, plan } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return fail(409, "Já existe uma conta com este email.");

    const planRecord = await prisma.plan.findUnique({ where: { slug: plan } });
    if (!planRecord) return fail(400, "Plano inválido.");

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: await hashPassword(password),
        planId: planRecord.id,
      },
    });

    const session = await getSession();
    session.userId = user.id;
    session.email = user.email;
    await session.save();

    await audit(user.id, "user.register", `user:${user.id}`, { plan });

    return ok({ id: user.id });
  } catch (e) {
    return handleError(e);
  }
}
