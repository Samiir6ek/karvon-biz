"use client";

import { useEffect, useState } from "react";
import { getCompletedLessons, isQuizPassed, PROGRESS_EVENT } from "@/lib/progress";

export function useCompletedLessons(): string[] {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const handler = () => setCompleted(getCompletedLessons());
    handler();
    window.addEventListener(PROGRESS_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  return completed;
}

export function useQuizPassed(trackId: number): boolean {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const handler = () => setPassed(isQuizPassed(trackId));
    handler();
    window.addEventListener(PROGRESS_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, [trackId]);

  return passed;
}

export function useBekatLocked(trackId: number): { locked: boolean; prevTrackId: number | null } {
  const prevTrackId = trackId > 1 ? trackId - 1 : null;
  const prevPassed = useQuizPassed(prevTrackId ?? -1);
  const locked = prevTrackId !== null && !prevPassed;
  return { locked, prevTrackId };
}
