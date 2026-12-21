"use client";

import Link from "next/link";
import { Clock } from "lucide-react";
import { FallbackLanguageBadge } from "@/components/i18n/FallbackLanguageBadge";
import { getTrackTitle, type Lesson, type Track } from "@/data/curriculum";
import type { LessonContent } from "@/content/lessons/schema";
import { getLessonTranslation } from "@/content/lessons/translations";
import { matchCompany } from "@/data/companies";
import { Pill } from "@/components/ui/Pill";
import { ProBox } from "@/components/lesson/ProBox";
import { LessonCompletion } from "@/components/lesson/LessonCompletion";
import { LessonSandbox } from "@/components/lesson/LessonSandbox";
import { LessonSectionBlock } from "@/components/lesson/LessonSectionBlock";
import { useLanguage } from "@/lib/i18n";

export function LessonPageContent({
  lesson,
  track,
  content,
  nextHref,
  isLastInTrack,
}: {
  lesson: Lesson;
  track: Track;
  content: LessonContent;
  nextHref: string | null;
  isLastInTrack: boolean;
}) {
  const { language } = useLanguage();
  const translation = language !== "uz" ? getLessonTranslation(lesson.id, language) : undefined;
  const title = translation?.title ?? lesson.title;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {/* Header */}
      <header className="mb-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone="teal">
            {lesson.trackId}-Bekat • {lesson.id.split(".")[1]}-Dars
          </Pill>
          <span className="flex items-center gap-1 text-xs text-(--color-slate)/50">
            <Clock size={13} /> {lesson.readingTime ?? "5 daqiqa"}
          </span>
          <span className="text-xs text-(--color-slate)/50">{lesson.syllabus}</span>
        </div>
        <h1 className="font-heading text-2xl font-extrabold leading-tight text-(--color-slate) sm:text-3xl">
          {title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {lesson.companies.map((tag) => {
            const company = matchCompany(tag);
            return company ? (
              <Link
                key={tag}
                href={`/companies#${company.id}`}
                className="rounded-full bg-(--color-slate)/8 px-3 py-1 text-xs font-semibold text-(--color-slate)/70 hover:bg-(--color-teal)/10 hover:text-(--color-teal)"
              >
                {tag}
              </Link>
            ) : (
              <span
                key={tag}
                className="rounded-full bg-(--color-slate)/8 px-3 py-1 text-xs font-semibold text-(--color-slate)/70"
              >
                {tag}
              </span>
            );
          })}
        </div>
        {lesson.youtubeId && (
          <div className="aspect-video w-full overflow-hidden rounded-2xl">
            <iframe
              src={`https://www.youtube.com/embed/${lesson.youtubeId}`}
              title={title}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        )}
      </header>

      {!translation && <FallbackLanguageBadge className="mb-8" />}

      {translation ? (
        <>
          <section className="mb-10 flex flex-col gap-4">
            <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
              <p className="text-(--color-slate)/80">{translation.summary}</p>
            </div>
          </section>

          <section className="mb-10 flex flex-col gap-4">
            {translation.content.map((paragraph, i) => (
              <p key={i} className="text-(--color-slate)/80">
                {paragraph}
              </p>
            ))}
          </section>

          {translation.keyTerms.length > 0 && (
            <section className="mb-10">
              <h2 className="mb-3 font-heading text-lg font-bold text-(--color-slate)">
                {language === "ru" ? "Ключевые термины" : "Key Terms"}
              </h2>
              <div className="flex flex-col gap-3">
                {translation.keyTerms.map((kt) => (
                  <div
                    key={kt.term}
                    className="rounded-xl border border-(--color-hairline) bg-white p-4"
                  >
                    <p className="font-heading font-bold text-(--color-slate)">{kt.term}</p>
                    <p className="mt-1 text-sm text-(--color-slate)/70">{kt.definition}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mb-10 flex flex-col gap-4">
            <h2 className="font-heading text-lg font-bold text-(--color-slate)">
              Founder Sandbox
            </h2>
            <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
              <LessonSandbox sandbox={content.sandbox} />
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Block 1 — Hook */}
          <section className="mb-10 flex flex-col gap-4">
            <h2 className="font-heading text-lg font-bold text-(--color-amber)">Bilasizmi?</h2>
            <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
              {content.hook.map((p, i) => (
                <p
                  key={i}
                  className={i > 0 ? "mt-3 text-(--color-slate)/80" : "text-(--color-slate)/80"}
                >
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* Block 2 — Concept sections */}
          {content.sections.map((section, i) => (
            <section key={i} className="mb-10">
              <LessonSectionBlock section={section} />
            </section>
          ))}

          {/* Block 3 — Sandbox */}
          <section className="mb-10 flex flex-col gap-4">
            <h2 className="font-heading text-lg font-bold text-(--color-slate)">
              Founder Sandbox
            </h2>
            <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
              <LessonSandbox sandbox={content.sandbox} />
            </div>
          </section>

          {/* Block 4 — Takeaways + Pro Box */}
          <section className="mb-10 flex flex-col gap-4">
            <div className="rounded-2xl border border-(--color-hairline) bg-white p-5">
              <h2 className="mb-3 font-heading text-lg font-bold text-(--color-slate)">
                Asosiy xulosalar
              </h2>
              <ul className="flex flex-col gap-2">
                {content.takeaways.map((tw, i) => (
                  <li key={i} className="flex gap-2 text-sm text-(--color-slate)/80">
                    <span className="font-numeric font-bold text-(--color-teal)">{i + 1}.</span>
                    {tw}
                  </li>
                ))}
              </ul>
            </div>
            <ProBox heading={content.proBox.heading} bullets={content.proBox.bullets} />
          </section>
        </>
      )}

      {/* Bottom nav & completion */}
      <LessonCompletion
        lesson={lesson}
        trackTitle={getTrackTitle(track, language)}
        trackSize={track.lessons.length}
        nextHref={nextHref}
        isLastInTrack={isLastInTrack}
      />
    </article>
  );
}
