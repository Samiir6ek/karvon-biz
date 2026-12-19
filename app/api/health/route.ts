import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";

export const runtime = "nodejs";

export async function GET() {
  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/health] database check failed", error);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
