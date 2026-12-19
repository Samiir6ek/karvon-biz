import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";

export const runtime = "nodejs";

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(200),
});

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid input." }, { status: 400 });
  }

  const admin = await db.adminUser.findUniqueOrThrow({ where: { id: session.adminId } });
  const valid = await verifyPassword(admin.passwordHash, parsed.data.currentPassword);
  if (!valid) {
    return NextResponse.json({ ok: false, error: "Current password is incorrect." }, { status: 401 });
  }

  const passwordHash = await hashPassword(parsed.data.newPassword);
  await db.adminUser.update({ where: { id: admin.id }, data: { passwordHash } });

  const info = readRequestInfo(request.headers);
  await logAdminAction(admin.email, "change_password", undefined, info.ip);

  return NextResponse.json({ ok: true });
}
