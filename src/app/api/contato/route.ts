import { NextRequest, NextResponse } from "next/server";
import { audit } from "@/lib/ai/logger";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  await audit(null, "contact.submit", "contact", {
    name: form.get("name"),
    email: form.get("email"),
    company: form.get("company"),
  });
  return NextResponse.redirect(new URL("/contato?ok=1", req.url), { status: 303 });
}
