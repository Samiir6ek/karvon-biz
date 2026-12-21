"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { useBekatLocked } from "@/lib/useProgress";
import { getTrackQuizHref } from "@/data/curriculum";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    heading: "Bu Bekat hali qulflangan",
    body: "Bu bekatni ochish uchun avval oldingi bekat yakunidagi 5 savollik sinovdan (kamida 4/5) o‘ting.",
    cta: "Sinovni topshirish",
  },
  ru: {
    heading: "Этот Бекат пока закрыт",
    body: "Чтобы открыть этот Бекат, сначала пройдите тест из 5 вопросов по предыдущему Бекату (минимум 4/5).",
    cta: "Пройти тест",
  },
  en: {
    heading: "This Bekat is still locked",
    body: "To unlock this Bekat, first pass the previous Bekat's 5-question quiz (at least 4/5).",
    cta: "Take the quiz",
  },
};

export function BekatLockGate({
  trackId,
  children,
}: {
  trackId: number;
  children: React.ReactNode;
}) {
  const { locked, prevTrackId } = useBekatLocked(trackId);
  const { language } = useLanguage();
  const c = TEXT[language];

  if (!locked) return <>{children}</>;

  const quizHref = prevTrackId ? getTrackQuizHref(prevTrackId) : "/library";

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <Lock size={32} className="text-(--color-slate)/30" />
      <h1 className="font-heading text-xl font-bold text-(--color-slate)">{c.heading}</h1>
      <p className="text-sm text-(--color-slate)/60">{c.body}</p>
      <Link
        href={quizHref}
        className="rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
      >
        {c.cta}
      </Link>
    </div>
  );
}
