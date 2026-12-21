"use client";

import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { tracks, getTrackQuizHref, getTrackTitle, getTrackDescription } from "@/data/curriculum";
import type { Track } from "@/data/curriculum";
import { trackCompletionCount } from "@/lib/progress";
import { useCompletedLessons, useBekatLocked } from "@/lib/useProgress";
import { useLanguage } from "@/lib/i18n";

const LOCKED_NOTE = {
  uz: "Oldingi bekat sinovidan o‘ting",
  ru: "Пройдите тест предыдущего Беката",
  en: "Pass the previous Bekat's quiz",
};

function BekatCard({ track }: { track: Track }) {
  const { language } = useLanguage();
  const completed = useCompletedLessons();
  const { locked, prevTrackId } = useBekatLocked(track.id);
  const done = trackCompletionCount(completed, track.id);
  const firstPublished = track.lessons.find((l) => l.published);
  const href = firstPublished
    ? `/bekat-${track.id}/${firstPublished.slug}`
    : "/library";
  const isComplete = done === track.lessons.length;
  const hasStarted = done > 0;

  if (locked) {
    const quizHref = prevTrackId ? getTrackQuizHref(prevTrackId) : "/library";
    return (
      <Link
        href={quizHref}
        className="group flex flex-col gap-3 rounded-2xl border border-(--color-hairline) bg-white/60 p-5 opacity-70 transition-all hover:opacity-90"
      >
        <div className="flex items-center justify-between">
          <span className="font-numeric text-xs font-bold text-(--color-slate)/40">
            {track.id}-BEKAT
          </span>
          <Lock size={14} className="text-(--color-slate)/30" />
        </div>
        <h3 className="font-heading text-base font-bold leading-snug text-(--color-slate)/60">
          {getTrackTitle(track, language)}
        </h3>
        <p className="text-xs text-(--color-slate)/40">{LOCKED_NOTE[language]}</p>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`group flex flex-col gap-3 rounded-2xl border bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md ${
        isComplete ? "border-(--color-teal)/40" : "border-(--color-hairline)"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-numeric text-xs font-bold text-(--color-amber)">
          {track.id}-BEKAT
        </span>
        {isComplete && <CheckCircle2 size={16} className="text-(--color-teal)" />}
      </div>
      <h3 className="font-heading text-base font-bold leading-snug text-(--color-slate)">
        {getTrackTitle(track, language)}
      </h3>
      <p className="text-xs text-(--color-slate)/50">{getTrackDescription(track, language)}</p>
      <div className="mt-auto">
        <div className="mb-1.5 h-1.5 w-full overflow-hidden rounded-full bg-(--color-hairline)">
          <div
            className={`h-full rounded-full transition-all ${
              hasStarted ? "bg-(--color-teal)" : "bg-(--color-amber)"
            }`}
            style={{ width: `${(done / track.lessons.length) * 100}%` }}
          />
        </div>
        <span className="font-numeric text-xs font-semibold text-(--color-slate)/60">
          {done}/{track.lessons.length}
        </span>
      </div>
    </Link>
  );
}

export function BekatRouteMap() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {tracks.map((track) => (
        <BekatCard key={track.id} track={track} />
      ))}
    </div>
  );
}
