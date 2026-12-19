import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";

export const runtime = "nodejs";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });
  if (session.role !== "owner") {
    return NextResponse.json({ ok: false, error: "Only the owner can remove admins." }, { status: 403 });
  }

  const { id } = await params;
  if (id === session.adminId) {
    return NextResponse.json({ ok: false, error: "You can't remove your own account." }, { status: 400 });
  }

  const admin = await db.adminUser.delete({ where: { id } }).catch(() => null);

  const info = readRequestInfo(request.headers);
  await logAdminAction(session.email ?? "unknown", "remove_admin", { id, email: admin?.email }, info.ip);

  return NextResponse.json({ ok: true });
}
