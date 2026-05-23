import { getUser } from "@/lib/session";

export const dynamic = "force-dynamic";
import { ok } from "@/lib/api";

export const runtime = "edge";

export async function GET() {
  const user = await getUser();
  if (!user) return ok({ user: null });
  return ok({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan ? { slug: user.plan.slug, name: user.plan.name } : null,
    },
  });
}
