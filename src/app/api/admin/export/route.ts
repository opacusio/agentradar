import { NextResponse } from "next/server";
import { getSubscribers, getFeatureRequests } from "@/lib/store";

export const dynamic = "force-dynamic";

// Admin export: GET /api/admin/export?key=<ADMIN_KEY>
// Returns the live subscriber and feature-request lists so a backup job can
// merge them into the durable repo copy. Returns 404 when ADMIN_KEY is unset
// or the key is wrong (the endpoint looks nonexistent to strangers).
export async function GET(request: Request) {
  const key = process.env.ADMIN_KEY;
  if (!key) return NextResponse.json({ ok: false }, { status: 404 });
  const provided = new URL(request.url).searchParams.get("key") ?? "";
  if (provided !== key) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({
    ok: true,
    subscribers: getSubscribers(),
    featureRequests: getFeatureRequests(),
    exportedAt: new Date().toISOString(),
  });
}
