import { getSession } from "@/lib/auth";
import { ok } from "@/lib/api";

export const runtime = "edge";

export async function POST() {
  const session = await getSession();
  session.destroy();
  return ok({ ok: true });
}
