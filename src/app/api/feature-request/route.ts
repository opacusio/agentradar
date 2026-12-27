import { NextResponse } from "next/server";
import { addFeaturedRequest } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      serverName?: string;
      url?: string;
      contactEmail?: string;
      tier?: string;
      txHash?: string;
      message?: string;
    };
    const result = addFeaturedRequest(body);
    if (!result.ok) {
      return NextResponse.json(result, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }
}
