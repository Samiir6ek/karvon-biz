"use client";

import type { EventName, EventProps } from "@/lib/analytics/events";

function utmParam(search: URLSearchParams, key: string): string | undefined {
  return search.get(key) ?? undefined;
}

/**
 * Fires a tracking event to /api/track. Never throws — a failed or blocked
 * beacon must not affect the page.
 */
export function track<N extends EventName>(name: N, props?: EventProps<N>): void {
  try {
    const search = new URLSearchParams(window.location.search);
    const payload = JSON.stringify({
      name,
      path: window.location.pathname,
      referrer: document.referrer || undefined,
      utmSource: utmParam(search, "utm_source"),
      utmMedium: utmParam(search, "utm_medium"),
      utmCampaign: utmParam(search, "utm_campaign"),
      props: props ?? {},
    });

    const url = "/api/track";
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon(url, new Blob([payload], { type: "application/json" }));

    if (!sent) {
      void fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Swallow — tracking is never allowed to break the page.
  }
}
