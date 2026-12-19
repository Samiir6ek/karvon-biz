"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics/track";
import type { EventName, EventProps } from "@/lib/analytics/events";

/** Fires a single tracking event once, when this component mounts. */
export function EventOnMount<N extends EventName>({
  name,
  props,
}: {
  name: N;
  props: EventProps<N>;
}) {
  useEffect(() => {
    track(name, props);
    // Only fire once per mount — intentionally ignoring prop identity churn.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
