"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { useBekatLocked } from "@/lib/useProgress";
import { getTrackQuizHref } from "@/data/curriculum";

export function BekatLockGate({
  trackId,
  children,
}: {
  trackId: number;
  children: React.ReactNode;
}) {
  const { locked, prevTrackId } = useBekatLocked(trackId);

  if (!locked) return <>{children}</>;

  const quizHref = prevTrackId ? getTrackQuizHref(prevTrackId) : "/library";

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <Lock size={32} className="text-(--color-slate)/30" />
      <h1 className="font-heading text-xl font-bold text-(--color-slate)">
        Bu Bekat hali qulflangan
      </h1>
      <p className="text-sm text-(--color-slate)/60">
        Bu bekatni ochish uchun avval oldingi bekat yakunidagi 5 savollik
        sinovdan (kamida 4/5) o‘ting.
      </p>
      <Link
        href={quizHref}
        className="rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
      >
        Sinovni topshirish
      </Link>
    </div>
  );
}
