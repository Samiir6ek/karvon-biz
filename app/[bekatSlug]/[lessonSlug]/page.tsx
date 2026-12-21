import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { getLessonBySlug, getTrack, getNextLesson } from "@/data/curriculum";
import { getLessonContent } from "@/content/lessons/registry";
import { Pill } from "@/components/ui/Pill";
import { BekatLockGate } from "@/components/lesson/BekatLockGate";
import { LessonTracker } from "@/components/analytics/LessonTracker";
import { LessonPageContent } from "@/components/lesson/LessonPageContent";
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
      <LessonTracker bekat={lesson.trackId} lessonSlug={lesson.slug} />
      <LessonPageContent
        lesson={lesson}
        track={track}
        content={content}
        nextHref={nextHref}
        isLastInTrack={isLastInTrack}
      />
    </BekatLockGate>
  );
}
