"use client";

import Link from "next/link";
import { PlayCircle, Clock, ArrowRight, BookOpen } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { Card } from "@/components/ui/Card";
import { ZanjiraDivider } from "@/components/UzbekPatterns";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { useLanguage, type Language } from "@/lib/i18n";

const EPISODES: Record<Language, { n: number; title: string; duration: string }[]> = {
  uz: [
    { n: 1, title: "Qandolatxona va Apple siri: Qo‘shilgan qiymat", duration: "6–8 daqiqa" },
    { n: 2, title: "Yandex Go va Korzinka pul dvigatellari", duration: "6–8 daqiqa" },
    { n: 3, title: "Oqtepa Lavash oshxona tiqinlari", duration: "6–8 daqiqa" },
    { n: 4, title: "Payme va Click: Narxni kim belgilaydi?", duration: "6–8 daqiqa" },
    { n: 5, title: "Uzum va Netflix: 7 ta raqobat ustunligi", duration: "6–8 daqiqa" },
  ],
  ru: [
    { n: 1, title: "Секрет кондитерской и Apple: добавленная стоимость", duration: "6–8 минут" },
    { n: 2, title: "Денежные двигатели Yandex Go и Korzinka", duration: "6–8 минут" },
    { n: 3, title: "Узкие места кухни Oqtepa Lavash", duration: "6–8 минут" },
    { n: 4, title: "Payme и Click: кто устанавливает цену?", duration: "6–8 минут" },
    { n: 5, title: "Uzum и Netflix: 7 конкурентных преимуществ", duration: "6–8 минут" },
  ],
  en: [
    { n: 1, title: "The bakery and Apple secret: Added Value", duration: "6–8 min" },
    { n: 2, title: "Yandex Go and Korzinka's money engines", duration: "6–8 min" },
    { n: 3, title: "Oqtepa Lavash's kitchen bottlenecks", duration: "6–8 min" },
    { n: 4, title: "Payme and Click: who sets the price?", duration: "6–8 min" },
    { n: 5, title: "Uzum and Netflix: 7 competitive advantages", duration: "6–8 min" },
  ],
};

const TEXT = {
  uz: {
    comingSoon: "TEZ KUNDA",
    heading: "Video darslar ustida ishlayapmiz",
    subheading:
      "Modern MBA va Acquired uslubidagi vizual tahlillar — endi o‘zbek tilida, 5 Bekat strukturasiga moslashtirilgan holda.",
    episodeComingSoon: "Tez kunda",
    ctaTitle: "1-epizod chiqqanda birinchi bo‘lib bilib oling",
    ctaBody: "Telegram kanalimizga qo‘shiling — e’lon darhol yetib boradi.",
    telegram: "Telegram",
    readLessons: "Darslarni o‘qish",
    newsletterTitle: "Videolar chiqqanda xabar beramiz",
    newsletterDescription: "Emailingizni qoldiring — 1-epizod chiqqan kuni sizga yozamiz.",
  },
  ru: {
    comingSoon: "СКОРО",
    heading: "Мы работаем над видеоуроками",
    subheading:
      "Визуальные разборы в стиле Modern MBA и Acquired — теперь на узбекском языке, адаптированные под структуру 5 Бекатов.",
    episodeComingSoon: "Скоро",
    ctaTitle: "Узнайте первыми о выходе 1-го эпизода",
    ctaBody: "Подпишитесь на наш Telegram-канал — анонс придёт сразу же.",
    telegram: "Telegram",
    readLessons: "Читать уроки",
    newsletterTitle: "Сообщим, когда выйдут видео",
    newsletterDescription: "Оставьте email — мы напишем вам в день выхода 1-го эпизода.",
  },
  en: {
    comingSoon: "COMING SOON",
    heading: "We're working on video lessons",
    subheading:
      "Modern MBA and Acquired-style visual breakdowns — now in Uzbek, adapted to the 5-Bekat structure.",
    episodeComingSoon: "Coming soon",
    ctaTitle: "Be the first to know when episode 1 drops",
    ctaBody: "Join our Telegram channel — you'll get the announcement instantly.",
    telegram: "Telegram",
    readLessons: "Read the lessons",
    newsletterTitle: "We'll let you know when videos launch",
    newsletterDescription: "Leave your email — we'll write to you the day episode 1 goes live.",
  },
};

export function VideosPageContent() {
  const { language } = useLanguage();
  const c = TEXT[language];
  const episodes = EPISODES[language];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <div className="mb-10 flex flex-col items-center gap-4 text-center">
        <Pill tone="amber">{c.comingSoon}</Pill>
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate) sm:text-4xl">
          {c.heading}
        </h1>
        <p className="max-w-lg text-(--color-slate)/60">{c.subheading}</p>
      </div>

      <div className="mb-10">
        <ZanjiraDivider />
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {episodes.map((ep) => (
          <Card key={ep.n} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--color-teal)/10 text-(--color-teal)">
              <PlayCircle size={22} />
            </div>
            <div className="flex-1">
              <p className="font-heading font-bold leading-snug text-(--color-slate)">
                {ep.n}. {ep.title}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs text-(--color-slate)/50">
                  <Clock size={13} /> {ep.duration}
                </span>
                <Pill tone="amber" className="py-0.5">
                  {c.episodeComingSoon}
                </Pill>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-heading font-bold text-(--color-slate)">{c.ctaTitle}</p>
          <p className="mt-1 text-sm text-(--color-slate)/60">{c.ctaBody}</p>
        </div>
        <div className="flex gap-3">
          <a
            href="https://t.me/karvon_biz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
          >
            {c.telegram} <ArrowRight size={15} />
          </a>
          <Link
            href="/library"
            className="flex items-center gap-2 rounded-full border border-(--color-hairline) bg-white px-5 py-2.5 text-sm font-semibold text-(--color-slate)"
          >
            <BookOpen size={15} /> {c.readLessons}
          </Link>
        </div>
      </Card>

      <Card className="mt-6">
        <NewsletterSignup
          source="videos"
          title={c.newsletterTitle}
          description={c.newsletterDescription}
        />
      </Card>
    </div>
  );
}
