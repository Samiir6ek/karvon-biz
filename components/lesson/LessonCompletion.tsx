"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  markLessonComplete,
  unmarkLessonComplete,
  trackCompletionCount,
  isQuizPassed,
  getQuizScore,
} from "@/lib/progress";
import { useCompletedLessons } from "@/lib/useProgress";
import { track } from "@/lib/analytics/track";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { ProofCardModal } from "./ProofCardModal";
import { BekatQuiz } from "./BekatQuiz";
import { getQuiz } from "@/data/quizzes";
import { getTrack } from "@/data/curriculum";
import type { Lesson } from "@/data/curriculum";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    progress: (done: number, total: number, title: string) =>
      `${done}/${total} dars yakunlandi — ${title}`,
    markDone: "Dars yakunlangan (bekor qilish)",
    markNotDone: "Darsni yakunlash",
    takeQuiz: (trackId: number) => `${trackId}-Bekat Sinovini Topshirish`,
    unlockNext: " (Keyingi bekatni ochish)",
    nextLesson: "Keyingi darsga o‘tish",
    backToLibrary: "Kutubxonaga qaytish",
    newsletterTitle: "Yangi darslardan xabardor bo‘ling",
    newsletterDescription: "Har bir yangi Bekat chiqqanda emailingizga xabar yuboramiz.",
  },
  ru: {
    progress: (done: number, total: number, title: string) =>
      `${done}/${total} уроков завершено — ${title}`,
    markDone: "Урок завершён (отменить)",
    markNotDone: "Завершить урок",
    takeQuiz: (trackId: number) => `Пройти тест по ${trackId}-Бекату`,
    unlockNext: " (открыть следующий Бекат)",
    nextLesson: "К следующему уроку",
    backToLibrary: "Вернуться в библиотеку",
    newsletterTitle: "Узнавайте о новых уроках первыми",
    newsletterDescription: "Мы напишем вам на почту, как только выйдет новый Бекат.",
  },
  en: {
    progress: (done: number, total: number, title: string) =>
      `${done}/${total} lessons complete — ${title}`,
    markDone: "Lesson complete (undo)",
    markNotDone: "Mark lesson complete",
    takeQuiz: (trackId: number) => `Take the Bekat ${trackId} Quiz`,
    unlockNext: " (unlocks the next Bekat)",
    nextLesson: "Next lesson",
    backToLibrary: "Back to the library",
    newsletterTitle: "Stay up to date on new lessons",
    newsletterDescription: "We'll email you the moment a new Bekat goes live.",
  },
};

export function LessonCompletion({
  lesson,
  trackTitle,
  trackSize,
  nextHref,
  isLastInTrack,
}: {
  lesson: Lesson;
  trackTitle: string;
  trackSize: number;
  nextHref: string | null;
  isLastInTrack: boolean;
}) {
  const { language } = useLanguage();
  const c = TEXT[language];
  const completed = useCompletedLessons();
  const [showQuiz, setShowQuiz] = useState(false);
  const [showProof, setShowProof] = useState(false);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const isDone = completed.includes(lesson.id);
  const doneInTrack = trackCompletionCount(completed, lesson.trackId);
  const quiz = getQuiz(lesson.trackId);
  const quizAlreadyPassed = isQuizPassed(lesson.trackId);

  const nextTrack = getTrack(lesson.trackId + 1);
  const nextTrackHref =
    nextTrack && nextTrack.lessons[0]
      ? `/bekat-${nextTrack.id}/${nextTrack.lessons[0].slug}`
      : undefined;

  function toggleDone() {
    if (isDone) {
      unmarkLessonComplete(lesson.id);
    } else {
      markLessonComplete(lesson.id);
    }
  }

  function handleAdvanceClick() {
    if (!isDone) markLessonComplete(lesson.id);
    track("lesson_complete", { bekat: lesson.trackId, lessonSlug: lesson.slug });
  }

  function handleBekatSinovi() {
    if (!isDone) markLessonComplete(lesson.id);
    if (quizAlreadyPassed) {
      setLastScore(getQuizScore(lesson.trackId));
      setShowProof(true);
    } else if (quiz) {
      setShowQuiz(true);
    } else {
      setShowProof(true);
    }
  }

  return (
    <div className="flex flex-col gap-4 border-t border-(--color-hairline) pt-8">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-(--color-hairline)">
        <div
          className="h-full rounded-full bg-(--color-teal) transition-all"
          style={{ width: `${(doneInTrack / trackSize) * 100}%` }}
        />
      </div>
      <p className="font-numeric text-xs font-semibold text-(--color-slate)/50">
        {c.progress(doneInTrack, trackSize, trackTitle)}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={toggleDone}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-(--color-hairline) bg-white px-5 py-3 text-sm font-semibold text-(--color-slate) transition-colors hover:border-(--color-teal)/40"
        >
          <CheckCircle2 size={16} className={isDone ? "text-(--color-teal)" : undefined} />
          {isDone ? c.markDone : c.markNotDone}
        </button>

        {isLastInTrack ? (
          <button
            onClick={handleBekatSinovi}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-(--color-amber) px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {c.takeQuiz(lesson.trackId)}
            {lesson.trackId < 5 ? c.unlockNext : ""}
            <ArrowRight size={15} />
          </button>
        ) : nextHref ? (
          <Link
            href={nextHref}
            onClick={handleAdvanceClick}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-(--color-teal) px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {c.nextLesson} <ArrowRight size={15} />
          </Link>
        ) : (
          <Link
            href="/library"
            onClick={handleAdvanceClick}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-(--color-hairline) bg-white px-5 py-3 text-sm font-semibold text-(--color-slate)"
          >
            {c.backToLibrary} <ArrowRight size={15} />
          </Link>
        )}
      </div>

      {showQuiz && quiz && (
        <BekatQuiz
          quiz={quiz}
          onPassed={(score) => {
            setLastScore(score);
            setShowQuiz(false);
            setShowProof(true);
          }}
        />
      )}

      {showProof && (
        <ProofCardModal
          trackId={lesson.trackId}
          trackTitle={trackTitle}
          score={lastScore ?? 5}
          onClose={() => setShowProof(false)}
          onRetake={() => {
            setShowProof(false);
            setShowQuiz(true);
          }}
          nextTrackHref={nextTrackHref}
        />
      )}

      <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
        <NewsletterSignup
          source="lesson"
          lessonSlug={lesson.slug}
          title={c.newsletterTitle}
          description={c.newsletterDescription}
        />
      </div>
    </div>
  );
}
