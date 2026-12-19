import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import { getLiveVisitorCount } from "@/lib/analytics/overview-stats";

export const runtime = "nodejs";

export async function GET() {
  const session = await getAdminSession();
  if (!session.adminId) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const count = await getLiveVisitorCount();
  return NextResponse.json({ ok: true, count });
}
