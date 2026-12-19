import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { hashPassword } from "@/lib/auth/password";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";

export const runtime = "nodejs";

const createAdminSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(200),
  role: z.enum(["owner", "admin"]).default("admin"),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });

  const admins = await db.adminUser.findMany({
    select: { id: true, email: true, role: true, createdAt: true },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json({ ok: true, admins });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });
  if (session.role !== "owner") {
    return NextResponse.json({ ok: false, error: "Only the owner can add admins." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid input." }, { status: 400 });
  }

  const existing = await db.adminUser.findUnique({ where: { email: parsed.data.email } });
  if (existing) {
    return NextResponse.json({ ok: false, error: "An admin with this email already exists." }, { status: 409 });
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const admin = await db.adminUser.create({
    data: { email: parsed.data.email, passwordHash, role: parsed.data.role },
    select: { id: true, email: true, role: true, createdAt: true },
  });

  const info = readRequestInfo(request.headers);
  await logAdminAction(session.email ?? "unknown", "create_admin", { email: admin.email, role: admin.role }, info.ip);

  return NextResponse.json({ ok: true, admin });
}
