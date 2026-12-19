import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { subscribeRequestSchema } from "@/lib/subscribe/schema";
import { generateUnsubscribeToken } from "@/lib/subscribe/token";
import { readRequestInfo } from "@/lib/analytics/request-info";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const info = readRequestInfo(request.headers);
    const { ok } = rateLimit(`subscribe:${info.ip}`, 5, 10 * 60_000);
    if (!ok) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }

    const body = await request.json().catch(() => null);

    // Honeypot: a real visitor never fills this hidden field. Pretend
    // success so a bot can't tell it was rejected.
    if (body && typeof body === "object" && "company" in body && body.company) {
      return NextResponse.json({ ok: true });
    }

    const parsed = subscribeRequestSchema.safeParse(body);
    if (!parsed.success) {
      const emailIssue = parsed.error.issues.find((i) => i.path[0] === "email");
      const consentIssue = parsed.error.issues.find((i) => i.path[0] === "consent");
      if (consentIssue) {
        return NextResponse.json({ ok: false, error: "consent_required" }, { status: 400 });
      }
      if (emailIssue) {
        return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
      }
      return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
    }

    const { email, name, source, lessonSlug } = parsed.data;

    const existing = await db.subscriber.findUnique({ where: { email } });

    if (existing && existing.status === "active") {
      return NextResponse.json({ ok: false, error: "duplicate" }, { status: 409 });
    }

    if (existing && existing.status === "unsubscribed") {
      await db.subscriber.update({
        where: { email },
        data: {
          status: "active",
          name: name ?? existing.name,
          source,
          lessonSlug: lessonSlug ?? existing.lessonSlug,
          consentAt: new Date(),
        },
      });
      return NextResponse.json({ ok: true, resubscribed: true });
    }

    await db.subscriber.create({
      data: {
        email,
        name: name ?? null,
        source,
        lessonSlug: lessonSlug ?? null,
        unsubscribeToken: generateUnsubscribeToken(),
        consentAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/subscribe] failed", error);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
