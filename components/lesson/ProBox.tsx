"use client";

import { useState } from "react";
import { ChevronDown, GraduationCap } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const TITLE = {
  uz: "A-Level & IB Pro Box — Xalqaro imtihon formulalari",
  ru: "A-Level и IB Pro Box — международные экзаменационные формулы",
  en: "A-Level & IB Pro Box — International exam formulas",
};

export function ProBox({
  heading,
  bullets,
}: {
  heading: string;
  bullets: { term: string; body: string }[];
}) {
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();

  return (
    <div className="overflow-hidden rounded-xl border border-(--color-hairline) bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <span className="flex items-center gap-2 font-heading text-sm font-bold text-(--color-slate)">
          <GraduationCap size={18} className="text-(--color-amber)" />
          {TITLE[language]}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-(--color-slate)/50 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="border-t border-(--color-hairline) p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-(--color-slate)/40">
            {heading}
          </p>
          <div className="flex flex-col gap-3">
            {bullets.map((b) => (
              <div key={b.term} className="rounded-lg bg-(--color-sand) p-3">
                <p className="font-numeric text-sm font-bold text-(--color-slate)">
                  {b.term}
                </p>
                <p className="mt-1 text-sm text-(--color-slate)/70">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
