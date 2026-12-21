"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

/** Shown when the current page has no translation for the active language yet. */
export function FallbackLanguageBadge({ className = "" }: { className?: string }) {
  const { language, t } = useLanguage();

  if (language === "uz") return null;

  return (
    <div
      className={`flex items-center gap-2 rounded-xl border border-(--color-amber)/30 bg-(--color-amber)/10 px-4 py-3 text-sm font-medium text-(--color-amber) ${className}`}
    >
      <Languages size={16} className="shrink-0" />
      {t.lessonFallback.badge}
    </div>
  );
}
