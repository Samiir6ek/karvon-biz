import { NextResponse } from "next/server";
import type { Prisma } from "@/lib/generated/prisma/client";
import { db } from "@/lib/db/client";
import { trackRequestSchema } from "@/lib/analytics/events";
import {
  isPrefetchRequest,
  readRequestInfo,
  referrerDomain,
} from "@/lib/analytics/request-info";
import { computeVisitorHash, getDailySalt, resolveSessionId } from "@/lib/analytics/visitor";
import { getAdminSession } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    if (isPrefetchRequest(request.headers)) {
      return NextResponse.json({ ok: true, skipped: "prefetch" });
    }

    const info = readRequestInfo(request.headers);
    if (info.isBot) {
      return NextResponse.json({ ok: true, skipped: "bot" });
    }
    if (info.dnt) {
      return NextResponse.json({ ok: true, skipped: "dnt" });
    }

    // Never record events fired from an authenticated admin's own browsing.
    const adminSession = await getAdminSession();
    if (adminSession.adminId) {
      return NextResponse.json({ ok: true, skipped: "admin" });
    }

    const { ok } = rateLimit(`track:${info.ip}`, 60, 60_000);
    if (!ok) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const parsed = trackRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
    }
    const { name, path, referrer, utmSource, utmMedium, utmCampaign, props } = parsed.data;

    const salt = await getDailySalt();
    const visitorHash = computeVisitorHash(salt, info.ip, info.userAgent);
    const sessionId = await resolveSessionId(visitorHash);

    await db.event.create({
      data: {
        name,
        path: path ?? null,
        referrerDomain: referrerDomain(referrer),
        utmSource: utmSource ?? null,
        utmMedium: utmMedium ?? null,
        utmCampaign: utmCampaign ?? null,
        visitorHash,
        sessionId,
        country: info.country,
        device: info.device,
        browser: info.browser,
        os: info.os,
        props: (props ?? undefined) as Prisma.InputJsonValue | undefined,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    // Tracking must never break or slow down the public site.
    console.error("[/api/track] failed", error);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
