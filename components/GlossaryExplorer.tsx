"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import glossary from "@/data/glossary.json";
import { track } from "@/lib/analytics/track";
import { useLanguage } from "@/lib/i18n";

type Entry = {
  id: string;
  term: string;
  category: string;
  uzbekPlain: string;
  officialDef: string;
  accountingEquivalent: string;
  lessonIds: string[];
};

export function GlossaryExplorer({ headerDivider }: { headerDivider?: ReactNode }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Barchasi");
  const entries = glossary as Entry[];

  const categories = useMemo(() => {
    return ["Barchasi", ...Array.from(new Set(entries.map((e) => e.category))).sort()];
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      const matchesQuery =
        !q ||
        e.term.toLowerCase().includes(q) ||
        e.uzbekPlain.toLowerCase().includes(q) ||
        e.accountingEquivalent.toLowerCase().includes(q);
      const matchesCategory = category === "Barchasi" || e.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [entries, query, category]);

  useEffect(() => {
    const q = query.trim();
    if (!q) return;
    const timer = setTimeout(() => {
      const hasResults = entries.some(
        (e) =>
          e.term.toLowerCase().includes(q.toLowerCase()) ||
          e.uzbekPlain.toLowerCase().includes(q.toLowerCase()) ||
          e.accountingEquivalent.toLowerCase().includes(q.toLowerCase())
      );
      track("glossary_search", { term: q.toLowerCase(), hasResults });
    }, 600);
    return () => clearTimeout(timer);
  }, [query, entries]);

  const grouped = useMemo(() => {
    const map = new Map<string, Entry[]>();
    for (const e of filtered) {
      const letter = e.term[0].toUpperCase();
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(e);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate)">
          {t.glossary.heading}
        </h1>
        <p className="mx-auto mt-2 max-w-md text-(--color-slate)/60">{t.glossary.description}</p>
      </div>
      {headerDivider && <div className="mb-8">{headerDivider}</div>}

      <div className="relative mb-8">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-(--color-slate)/40"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.glossary.searchPlaceholder}
          className="w-full rounded-full border border-(--color-hairline) bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-(--color-teal)"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              category === c
                ? "bg-(--color-teal) text-white"
                : "bg-(--color-teal)/10 text-(--color-teal) hover:bg-(--color-teal)/20"
            }`}
          >
            {c === "Barchasi" ? t.glossary.all : c}
          </button>
        ))}
      </div>

      {grouped.length === 0 && (
        <p className="text-center text-(--color-slate)/50">{t.glossary.noResults}</p>
      )}

      <div className="flex flex-col gap-8">
        {grouped.map(([letter, items]) => (
          <div key={letter}>
            <h2 className="mb-3 font-heading text-lg font-bold text-(--color-amber)">
              {letter}
            </h2>
            <div className="flex flex-col gap-3">
              {items.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-(--color-hairline) bg-white p-4"
                >
                  <div className="mb-1 flex items-baseline justify-between gap-2">
                    <h3 className="font-heading font-bold text-(--color-slate)">
                      {entry.term}
                    </h3>
                    <span className="shrink-0 text-xs text-(--color-slate)/40">
                      {entry.category}
                    </span>
                  </div>
                  <p className="text-sm text-(--color-slate)/80">{entry.uzbekPlain}</p>
                  <p className="mt-2 text-xs italic text-(--color-slate)/50">
                    {entry.officialDef}
                  </p>
                  <p className="mt-2 font-numeric text-xs font-semibold text-(--color-teal)">
                    {entry.accountingEquivalent}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
