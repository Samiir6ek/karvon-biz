"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics/track";

/**
 * Fires lesson_view on mount, and lesson_complete the first time the
 * reader scrolls past 90% of the article's scroll height.
 */
export function LessonTracker({
  bekat,
  lessonSlug,
}: {
  bekat: number;
  lessonSlug: string;
}) {
  const completedRef = useRef(false);
  const mountedAtRef = useRef(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
    track("lesson_view", { bekat, lessonSlug });

    function handleScroll() {
      if (completedRef.current) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollable > 0 ? (doc.scrollTop + doc.clientHeight) / doc.scrollHeight : 1;
      if (ratio >= 0.9) {
        completedRef.current = true;
        const timeOnPageSec = Math.round((Date.now() - mountedAtRef.current) / 1000);
        track("lesson_complete", { bekat, lessonSlug, timeOnPageSec });
        window.removeEventListener("scroll", handleScroll);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bekat, lessonSlug]);

  return null;
}
