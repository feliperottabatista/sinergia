import { cache } from "react";
import { redirect } from "next/navigation";
import { getSession } from "./auth";
import { prisma } from "./prisma";
import { planHasFeature, type FeatureKey } from "./plans";

export type AuthedUser = Awaited<ReturnType<typeof loadUser>>;

async function loadUser(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    include: { plan: true },
  });
}

/**
 * Memoizado por request com React.cache — primeira chamada faz a query Prisma,
 * chamadas seguintes no mesmo request (layout + page + components) reusam o
 * resultado. Reduz drasticamente o CPU consumido por página no Workers.
 */
export const getUser = cache(async () => {
  const session = await getSession();
  if (!session.userId) return null;
  return loadUser(session.userId);
});

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/entrar");
  return user;
}

export async function requireUserAPI(): Promise<NonNullable<AuthedUser>> {
  const user = await getUser();
  if (!user) {
    throw new HttpError(401, "Autenticação necessária.");
  }
  return user;
}

export function ensureFeature(
  user: NonNullable<AuthedUser>,
  feature: FeatureKey,
) {
  const features = (user.plan?.features ?? {}) as Record<string, boolean>;
  if (!planHasFeature(features, feature)) {
    throw new HttpError(
      403,
      `Recurso indisponível no plano atual. Faça upgrade para acessar "${feature}".`,
    );
  }
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
