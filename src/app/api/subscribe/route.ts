import { NextResponse } from "next/server";
import { addSubscriber } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const result = addSubscriber(body.email ?? "");
    if (!result.ok) {
      return NextResponse.json(result, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }
}
