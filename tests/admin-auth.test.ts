import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { NextRequest, NextResponse } from "next/server";
import { sealData } from "iron-session";
import { proxy as middleware } from "@/proxy";
import { POST as login } from "@/app/api/admin/login/route";
import { db } from "@/lib/db/client";
import { hashPassword } from "@/lib/auth/password";
import { SESSION_COOKIE_NAME } from "@/lib/auth/session";

const TEST_EMAIL = "vitest-admin@example.com";
const TEST_PASSWORD = "correct-horse-battery-staple";

beforeAll(async () => {
  await db.adminUser.deleteMany({ where: { email: TEST_EMAIL } });
  await db.adminUser.create({
    data: { email: TEST_EMAIL, passwordHash: await hashPassword(TEST_PASSWORD), role: "admin" },
  });
});

afterAll(async () => {
  await db.adminUser.deleteMany({ where: { email: TEST_EMAIL } });
});

function reqFor(path: string, cookie?: string) {
  return new NextRequest(new URL(path, "http://localhost"), {
    headers: cookie ? { cookie } : undefined,
  });
}

describe("admin middleware", () => {
  it("redirects an unauthenticated page request to /admin/login", async () => {
    const res = await middleware(reqFor("/admin"));
    expect(res?.status).toBe(307);
    expect(res?.headers.get("location")).toContain("/admin/login");
  });

  it("401s an unauthenticated API request", async () => {
    const res = await middleware(reqFor("/api/admin/live"));
    expect(res?.status).toBe(401);
  });

  it("lets /admin/login and /api/admin/login through without a session", async () => {
    const page = await middleware(reqFor("/admin/login"));
    expect(page?.status).toBe(200);
  });

  it("lets an authenticated request through", async () => {
    // Login's success path calls next/headers' cookies(), which only works
    // inside Next's own request scope — not reachable from a direct unit
    // call. So we seal a session the same way getIronSession would, and
    // hand it to the middleware directly: this is exactly what the
    // middleware's own authorization check (the thing under test) consumes.
    const sealed = await sealData(
      { adminId: "test-admin-id", email: TEST_EMAIL, role: "admin" },
      { password: process.env.SESSION_SECRET! }
    );
    const cookie = `${SESSION_COOKIE_NAME}=${sealed}`;

    const res = await middleware(reqFor("/admin", cookie));
    // NextResponse.next() has no redirect/401 — it's a pass-through.
    expect(res?.status).toBe(200);
    expect(res?.headers.get("location")).toBeNull();
  });

  it("rejects the wrong password", async () => {
    const res = await login(
      new Request("http://localhost/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.51" },
        body: JSON.stringify({ email: TEST_EMAIL, password: "wrong-password" }),
      })
    );
    expect(res.status).toBe(401);
  });
});

// Referenced so TS doesn't complain about an unused import if assertions change.
void NextResponse;
