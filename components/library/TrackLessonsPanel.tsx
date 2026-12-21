"use client";

import Link from "next/link";
import { Lock, CheckCircle2, ChevronRight } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { useBekatLocked } from "@/lib/useProgress";
import { getTrackQuizHref, getLessonTitle } from "@/data/curriculum";
import type { Track } from "@/data/curriculum";
import { useLanguage } from "@/lib/i18n";

export function TrackLessonsPanel({ track }: { track: Track }) {
  const { locked, prevTrackId } = useBekatLocked(track.id);
  const { language } = useLanguage();

  if (locked) {
    const quizHref = prevTrackId ? getTrackQuizHref(prevTrackId) : "/library";
    return (
      <div className="flex items-center gap-4 rounded-xl border border-(--color-hairline) bg-white/60 p-5 opacity-80">
        <Lock size={20} className="shrink-0 text-(--color-slate)/30" />
        <div className="flex-1">
          <p className="text-sm font-medium text-(--color-slate)/70">
            Bu bekatni ochish uchun avval oldingi bekat yakunidagi 5 savollik
            sinovdan (kamida 4/5) o‘ting.
          </p>
        </div>
        <Link
          href={quizHref}
          className="shrink-0 rounded-full bg-(--color-teal) px-4 py-2 text-xs font-semibold text-white"
        >
          Sinovni topshirish
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {track.lessons.map((lesson) => {
        const content = lesson.published ? (
          <Link
            href={`/bekat-${track.id}/${lesson.slug}`}
            className="flex items-center gap-4 rounded-xl border border-(--color-hairline) bg-white p-4 transition-colors hover:border-(--color-teal)/40"
          >
            <CheckCircle2 size={18} className="shrink-0 text-(--color-teal)" />
            <div className="flex-1">
              <p className="font-medium text-(--color-slate)">
                {lesson.id}. {getLessonTitle(lesson, language)}
              </p>
              <p className="mt-0.5 text-xs text-(--color-slate)/50">
                {lesson.companies.join(" · ")} — {lesson.syllabus}
              </p>
            </div>
            <ChevronRight size={18} className="shrink-0 text-(--color-slate)/30" />
          </Link>
        ) : (
          <div className="flex items-center gap-4 rounded-xl border border-(--color-hairline) bg-white/60 p-4 opacity-70">
            <Lock size={18} className="shrink-0 text-(--color-slate)/30" />
            <div className="flex-1">
              <p className="font-medium text-(--color-slate)/70">
                {lesson.id}. {getLessonTitle(lesson, language)}
              </p>
              <p className="mt-0.5 text-xs text-(--color-slate)/40">
                {lesson.companies.join(" · ")} — {lesson.syllabus}
              </p>
            </div>
            <Pill tone="amber">Tez kunda</Pill>
          </div>
        );
        return <div key={lesson.id}>{content}</div>;
      })}
    </div>
  );
}
