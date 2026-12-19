import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { logAdminAction } from "@/lib/auth/audit";
import { readRequestInfo } from "@/lib/analytics/request-info";
import { buildSubscriberWhere, csvEscape } from "@/lib/admin/subscribers";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session.adminId) return NextResponse.json({ ok: false }, { status: 401 });

  const url = new URL(request.url);
  const where = buildSubscriberWhere({
    q: url.searchParams.get("q") ?? undefined,
    status: (url.searchParams.get("status") as "active" | "unsubscribed" | null) ?? undefined,
    source: url.searchParams.get("source") ?? undefined,
    from: url.searchParams.get("from") ?? undefined,
    to: url.searchParams.get("to") ?? undefined,
  });

  const subscribers = await db.subscriber.findMany({ where, orderBy: { createdAt: "desc" } });

  const header = "email,name,source,lesson_slug,created_at,status";
  const rows = subscribers.map((s) =>
    [
      s.email,
      s.name ?? "",
      s.source,
      s.lessonSlug ?? "",
      s.createdAt.toISOString(),
      s.status,
    ]
      .map((v) => csvEscape(String(v)))
      .join(",")
  );
  const csv = [header, ...rows].join("\n");

  const info = readRequestInfo(request.headers);
  await logAdminAction(session.email ?? "unknown", "export_subscribers_csv", { count: subscribers.length }, info.ip);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="karvon-subscribers-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
    },
  });
}
