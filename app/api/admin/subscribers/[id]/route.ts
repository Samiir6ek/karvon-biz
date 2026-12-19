import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";

export const runtime = "nodejs";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });

  const { id } = await params;
  const subscriber = await db.subscriber.update({
    where: { id },
    data: { status: "unsubscribed" },
  });

  const info = readRequestInfo(request.headers);
  await logAdminAction(session.email ?? "unknown", "unsubscribe_subscriber", { id, email: subscriber.email }, info.ip);

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });

  const { id } = await params;
  const subscriber = await db.subscriber.delete({ where: { id } }).catch(() => null);

  const info = readRequestInfo(request.headers);
  await logAdminAction(
    session.email ?? "unknown",
    "delete_subscriber",
    { id, email: subscriber?.email },
    info.ip
  );

  return NextResponse.json({ ok: true });
}
