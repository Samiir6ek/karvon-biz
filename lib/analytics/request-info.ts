import { isbot } from "isbot";
import { UAParser } from "ua-parser-js";

export type RequestInfo = {
  ip: string;
  userAgent: string;
  isBot: boolean;
  country: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  dnt: boolean;
};

function firstForwardedIp(value: string | null): string | null {
  if (!value) return null;
  return value.split(",")[0]?.trim() || null;
}

export function readRequestInfo(headers: Headers): RequestInfo {
  const userAgent = headers.get("user-agent") ?? "";
  const ip =
    firstForwardedIp(headers.get("x-forwarded-for")) ??
    headers.get("x-real-ip") ??
    "0.0.0.0";

  const country =
    headers.get("x-vercel-ip-country") ?? headers.get("cf-ipcountry") ?? null;

  const parsed = UAParser(userAgent);

  return {
    ip,
    userAgent,
    isBot: isbot(userAgent),
    country: country && country !== "XX" ? country : null,
    device: parsed.device.type ?? "desktop",
    browser: parsed.browser.name ?? null,
    os: parsed.os.name ?? null,
    dnt: headers.get("dnt") === "1",
  };
}

/** Requests whose Sec-Purpose/Purpose header marks them as prefetches. */
export function isPrefetchRequest(headers: Headers): boolean {
  const purpose = headers.get("purpose") ?? headers.get("sec-purpose") ?? "";
  return purpose.toLowerCase().includes("prefetch");
}

export function referrerDomain(referrer: string | undefined | null): string | null {
  if (!referrer) return null;
  try {
    return new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
