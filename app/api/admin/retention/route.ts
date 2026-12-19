import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";

export const runtime = "nodejs";

const RETENTION_MONTHS = 13;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });

  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);

  const { count } = await db.event.deleteMany({ where: { createdAt: { lt: cutoff } } });

  const info = readRequestInfo(request.headers);
  await logAdminAction(session.email ?? "unknown", "delete_old_events", { deleted: count, cutoff }, info.ip);

  return NextResponse.json({ ok: true, deleted: count });
}
