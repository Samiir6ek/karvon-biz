"use client";

import { useState } from "react";
import glossary from "@/data/glossary.json";

type Entry = {
  id: string;
  term: string;
  uzbekPlain: string;
  officialDef: string;
  accountingEquivalent: string;
};

export function Term({ id, children }: { id: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const entry = (glossary as Entry[]).find((e) => e.id === id);

  if (!entry) return <>{children}</>;

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="cursor-help border-b-2 border-dotted border-(--color-amber) font-semibold text-(--color-teal)"
      >
        {children}
      </button>
      {open && (
        <span className="absolute left-1/2 top-full z-20 mt-2 block w-64 -translate-x-1/2 rounded-xl border border-(--color-hairline) bg-white p-4 text-left shadow-lg sm:w-80">
          <span className="mb-1 block font-heading text-sm font-bold text-(--color-slate)">
            {entry.term}
          </span>
          <span className="block text-xs text-(--color-slate)/80">
            {entry.uzbekPlain}
          </span>
          <span className="mt-2 block border-t border-(--color-hairline) pt-2 text-[11px] italic text-(--color-slate)/50">
            {entry.officialDef}
          </span>
          <span className="mt-2 block font-numeric text-[11px] font-semibold text-(--color-teal)">
            {entry.accountingEquivalent}
          </span>
        </span>
      )}
    </span>
  );
}
