import { NextResponse } from "next/server";
import { getActiveTemplate } from "@/lib/templates";

/**
 * GET /api/template
 * Returns the current active template and when it was last updated.
 * Use this to detect template changes and refetch/revalidate when needed.
 * Set TEMPLATE_ID (default|card|minimal) and TEMPLATE_UPDATED_AT (ISO string) in env.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const config = getActiveTemplate();
  return NextResponse.json(config);
}
