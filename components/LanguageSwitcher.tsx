"use client";

import { useLanguage, type Language } from "@/lib/i18n";

const OPTIONS: { value: Language; label: string }[] = [
  { value: "uz", label: "UZ" },
  { value: "ru", label: "RUS" },
  { value: "en", label: "ENG" },
];

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-(--color-hairline) bg-[#FAF6F0] p-0.5 ${className}`}
      role="group"
      aria-label="Til tanlash / Choose language"
    >
      {OPTIONS.map((opt, i) => {
        const active = language === opt.value;
        return (
          <span key={opt.value} className="flex items-center">
            {i > 0 && <span className="px-0.5 text-[10px] text-(--color-slate)/30">|</span>}
            <button
              type="button"
              onClick={() => setLanguage(opt.value)}
              aria-pressed={active}
              className={`rounded-full px-2.5 py-1 text-xs font-bold tracking-wide transition-colors ${
                active
                  ? "bg-[#163E63] text-white"
                  : "text-(--color-slate)/60 hover:text-(--color-slate)"
              }`}
            >
              {opt.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}
