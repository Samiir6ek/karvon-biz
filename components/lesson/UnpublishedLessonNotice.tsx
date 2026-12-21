"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import type { Lesson } from "@/data/curriculum";
import { useLanguage } from "@/lib/i18n";

const TEXT = {
  uz: {
    comingSoon: "Tez kunda",
    body: (companies: string, concepts: string) =>
      `Bu dars hali tayyorlanmoqda. ${companies} tahlili va ${concepts} konseptlari tez kunda shu yerda bo‘ladi.`,
    back: "Kutubxonaga qaytish",
  },
  ru: {
    comingSoon: "Скоро",
    body: (companies: string, concepts: string) =>
      `Этот урок ещё готовится. Разбор ${companies} и концепции ${concepts} скоро появятся здесь.`,
    back: "Вернуться в библиотеку",
  },
  en: {
    comingSoon: "Coming soon",
    body: (companies: string, concepts: string) =>
      `This lesson is still being prepared. The ${companies} case study and the concepts of ${concepts} will be here soon.`,
    back: "Back to the library",
  },
};

export function UnpublishedLessonNotice({ lesson }: { lesson: Lesson }) {
  const { language } = useLanguage();
  const c = TEXT[language];

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <Lock size={32} className="text-(--color-slate)/30" />
      <h1 className="font-heading text-2xl font-bold text-(--color-slate)">{lesson.title}</h1>
      <Pill tone="amber">{c.comingSoon}</Pill>
      <p className="text-sm text-(--color-slate)/60">
        {c.body(lesson.companies.join(", "), lesson.concepts.join(", "))}
      </p>
      <Link
        href="/library"
        className="rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
      >
        {c.back}
      </Link>
    </div>
  );
}
