import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { verifyPassword } from "@/lib/auth/password";
import { getAdminSession } from "@/lib/auth/session";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});

export async function POST(request: Request) {
  const info = readRequestInfo(request.headers);

  // 5 failed attempts per 15 minutes per IP.
  const { ok } = rateLimit(`admin-login:${info.ip}`, 5, 15 * 60_000);
  if (!ok) {
    return NextResponse.json(
      { ok: false, error: "Juda ko'p urinish. 15 daqiqadan so'ng qayta urining." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Email yoki parol noto'g'ri." }, { status: 400 });
  }

  const { email, password } = parsed.data;
  const admin = await db.adminUser.findUnique({ where: { email } });

  const valid = admin ? await verifyPassword(admin.passwordHash, password) : false;
  if (!admin || !valid) {
    await logAdminAction(email, "login_failed", undefined, info.ip);
    return NextResponse.json({ ok: false, error: "Email yoki parol noto'g'ri." }, { status: 401 });
  }

  const session = await getAdminSession();
  session.adminId = admin.id;
  session.email = admin.email;
  session.role = admin.role;
  await session.save();

  await logAdminAction(admin.email, "login", undefined, info.ip);

  return NextResponse.json({ ok: true });
}
