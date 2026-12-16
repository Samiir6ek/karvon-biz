"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { Card } from "@/components/ui/Card";
import { WeeklyCaseModal } from "./WeeklyCaseModal";

const STORAGE_KEY = "karvon_weekly_case_1";

export function WeeklyCaseCard() {
  const [open, setOpen] = useState(false);
  const [solved, setSolved] = useState(() => {
    if (typeof window === "undefined") return false;
    return Boolean(window.localStorage.getItem(STORAGE_KEY));
  });

  return (
    <>
      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Pill tone="amber">Haftalik Keys</Pill>
            {solved && <Pill tone="teal">✓ Yechilgan</Pill>}
          </div>
          <p className="max-w-xl font-heading text-lg font-bold text-(--color-slate)">
            Toshkentdagi mahalliy kitob do‘koni Uzum Market bilan qanday
            raqobatlasha oladi?
          </p>
          <p className="text-sm text-(--color-slate)/60">
            3 gapdan iborat strategiyangizni yozing va darhol ekspert tahlili
            bilan solishtiring.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-(--color-slate) px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          {solved ? "Yechimni ko‘rish" : "Strategiya yozish"}
          <ArrowRight size={15} />
        </button>
      </Card>

      {open && (
        <WeeklyCaseModal
          onClose={() => setOpen(false)}
          onSaved={() => setSolved(true)}
        />
      )}
    </>
  );
}
