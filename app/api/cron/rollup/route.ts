import { NextResponse } from "next/server";
import { rollupDay } from "@/lib/analytics/rollup";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  await rollupDay();
  return NextResponse.json({ ok: true });
}
