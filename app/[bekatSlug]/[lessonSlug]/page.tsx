import { notFound } from "next/navigation";
import { getLessonBySlug, getTrack, getNextLesson } from "@/data/curriculum";
import { getLessonContent } from "@/content/lessons/registry";
import { BekatLockGate } from "@/components/lesson/BekatLockGate";
import { LessonTracker } from "@/components/analytics/LessonTracker";
import { LessonPageContent } from "@/components/lesson/LessonPageContent";
import { UnpublishedLessonNotice } from "@/components/lesson/UnpublishedLessonNotice";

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
    return <UnpublishedLessonNotice lesson={lesson} />;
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
