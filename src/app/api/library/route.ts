import { requireUserAPI } from "@/lib/session";

export const dynamic = "force-dynamic";
import { ok, handleError } from "@/lib/api";
import { searchLibrary, listLibraryFacets } from "@/lib/library/search";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    await requireUserAPI();
    const { searchParams } = new URL(req.url);
    const [docs, facets] = await Promise.all([
      searchLibrary({
        q: searchParams.get("q") ?? undefined,
        agency: searchParams.get("agency") ?? undefined,
        type: searchParams.get("type") ?? undefined,
        topic: searchParams.get("topic") ?? undefined,
      }),
      listLibraryFacets(),
    ]);
    return ok({ docs, facets });
  } catch (e) {
    return handleError(e);
  }
}
