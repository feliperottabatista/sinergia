import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession, verifyPassword } from "@/lib/auth";
import { ok, fail, handleError } from "@/lib/api";
import { audit } from "@/lib/ai/logger";

export const runtime = "edge";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return fail(400, "Dados inválidos.");
    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return fail(401, "Credenciais inválidas.");

    const okPwd = await verifyPassword(password, user.passwordHash);
    if (!okPwd) return fail(401, "Credenciais inválidas.");

    const session = await getSession();
    session.userId = user.id;
    session.email = user.email;
    await session.save();

    await audit(user.id, "user.login", `user:${user.id}`);

    return ok({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
