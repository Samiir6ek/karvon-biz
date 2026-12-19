import { notFound } from "next/navigation";
import { Clock, Lock } from "lucide-react";
import { getLessonBySlug, getTrack, getNextLesson } from "@/data/curriculum";
import { getLessonContent } from "@/content/lessons/registry";
import { matchCompany } from "@/data/companies";
import { Pill } from "@/components/ui/Pill";
import { ProBox } from "@/components/lesson/ProBox";
import { LessonCompletion } from "@/components/lesson/LessonCompletion";
import { BekatLockGate } from "@/components/lesson/BekatLockGate";
import { LessonSandbox } from "@/components/lesson/LessonSandbox";
import { LessonSectionBlock } from "@/components/lesson/LessonSectionBlock";
import { LessonTracker } from "@/components/analytics/LessonTracker";
import Link from "next/link";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ bekatSlug: string; lessonSlug: string }>;
}) {
  const { bekatSlug, lessonSlug } = await params;
  const trackMatch = /^bekat-(\d+)$/.exec(bekatSlug);
  if (!trackMatch) notFound();
  const trackIdNum = Number(trackMatch[1]);
  const lesson = getLessonBySlug(trackIdNum, lessonSlug);

  if (!lesson) notFound();

  const track = getTrack(lesson.trackId)!;

  if (!lesson.published) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <Lock size={32} className="text-(--color-slate)/30" />
        <h1 className="font-heading text-2xl font-bold text-(--color-slate)">
          {lesson.title}
        </h1>
        <Pill tone="amber">Tez kunda</Pill>
        <p className="text-sm text-(--color-slate)/60">
          Bu dars hali tayyorlanmoqda. {lesson.companies.join(", ")} tahlili
          va {lesson.concepts.join(", ")} konseptlari tez kunda shu yerda
          bo‘ladi.
        </p>
        <Link
          href="/library"
          className="rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
        >
          Kutubxonaga qaytish
        </Link>
      </div>
    );
  }

  const content = getLessonContent(lesson.id);
  const nextLesson = getNextLesson(lesson);
  const isLastInTrack = track.lessons[track.lessons.length - 1].id === lesson.id;
  const nextHref =
    !isLastInTrack && nextLesson && nextLesson.published
      ? `/bekat-${nextLesson.trackId}/${nextLesson.slug}`
      : null;

  if (!content) notFound();

  return (
    <BekatLockGate trackId={lesson.trackId}>
    <article className="mx-auto max-w-3xl px-4 py-10">
      <LessonTracker bekat={lesson.trackId} lessonSlug={lesson.slug} />
      {/* Header */}
      <header className="mb-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone="teal">
            {lesson.trackId}-Bekat • {lesson.id.split(".")[1]}-Dars
          </Pill>
          <span className="flex items-center gap-1 text-xs text-(--color-slate)/50">
            <Clock size={13} /> {lesson.readingTime ?? "5 daqiqa"}
          </span>
          <span className="text-xs text-(--color-slate)/50">
            {lesson.syllabus}
          </span>
        </div>
        <h1 className="font-heading text-2xl font-extrabold leading-tight text-(--color-slate) sm:text-3xl">
          {lesson.title}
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
              title={lesson.title}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        )}
      </header>

      {/* Block 1 — Hook */}
      <section className="mb-10 flex flex-col gap-4">
        <h2 className="font-heading text-lg font-bold text-(--color-amber)">
          Bilasizmi?
        </h2>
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
            {content.takeaways.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm text-(--color-slate)/80">
                <span className="font-numeric font-bold text-(--color-teal)">
                  {i + 1}.
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <ProBox heading={content.proBox.heading} bullets={content.proBox.bullets} />
      </section>

      {/* Bottom nav & completion */}
      <LessonCompletion
        lesson={lesson}
        trackTitle={track.titleUz}
        trackSize={track.lessons.length}
        nextHref={nextHref}
        isLastInTrack={isLastInTrack}
      />
    </article>
    </BekatLockGate>
  );
}
