import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/content/search";

/** Search index, generated at build time and fetched only when a visitor opens the search box. */
export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json(await buildSearchIndex(), { headers: { "X-Robots-Tag": "noindex" } });
}
