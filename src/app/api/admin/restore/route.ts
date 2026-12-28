import { NextResponse } from "next/server";
import { importSubscribers } from "@/lib/store";

export const dynamic = "force-dynamic";

// Admin restore: POST /api/admin/restore?key=<ADMIN_KEY>
// Body: { "subscribers": [{ "email": "...", "createdAt": "..." }] }
// Merges the given list into the live store (dedup by email) — used to
// re-seed the instance after a restart wiped $DATA_DIR.
export async function POST(request: Request) {
  const key = process.env.ADMIN_KEY;
  if (!key) return NextResponse.json({ ok: false }, { status: 404 });
  const provided = new URL(request.url).searchParams.get("key") ?? "";
  if (provided !== key) return NextResponse.json({ ok: false }, { status: 404 });
  try {
    const body = (await request.json()) as {
      subscribers?: { email?: string; createdAt?: string }[];
    };
    if (!Array.isArray(body.subscribers)) {
      return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
    }
    const result = importSubscribers(body.subscribers);
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }
}
