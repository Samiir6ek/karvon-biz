"use client";

import { useId, useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import { track } from "@/lib/analytics/track";
import type { SUBSCRIBE_SOURCES } from "@/lib/subscribe/schema";
import { useLanguage } from "@/lib/i18n";

type Source = (typeof SUBSCRIBE_SOURCES)[number];

type Status = "idle" | "loading" | "success" | "duplicate" | "error";

const TEXT = {
  uz: {
    defaultTitle: "Yangiliklardan xabardor bo‘ling",
    defaultDescription: "Yangi darslar va foydali maqolalar haqida birinchilardan bo‘lib bilib oling.",
    emailPlaceholder: "email@misol.uz",
    namePlaceholder: "Ismingiz (ixtiyoriy)",
    consent: "Karvon yangiliklarini emailga olishga roziman",
    sending: "Yuborilmoqda...",
    subscribe: "Obuna bo‘lish",
    success: "Rahmat! Obuna bo‘ldingiz.",
    duplicate: "Bu email allaqachon obuna bo‘lgan.",
    error: "Xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring.",
  },
  ru: {
    defaultTitle: "Будьте в курсе новостей",
    defaultDescription: "Узнавайте первыми о новых уроках и полезных статьях.",
    emailPlaceholder: "email@example.uz",
    namePlaceholder: "Ваше имя (необязательно)",
    consent: "Я согласен(на) получать новости Karvon по email",
    sending: "Отправка...",
    subscribe: "Подписаться",
    success: "Спасибо! Вы подписались.",
    duplicate: "Этот email уже подписан.",
    error: "Произошла ошибка. Попробуйте ещё раз чуть позже.",
  },
  en: {
    defaultTitle: "Stay up to date",
    defaultDescription: "Be the first to know about new lessons and useful articles.",
    emailPlaceholder: "email@example.com",
    namePlaceholder: "Your name (optional)",
    consent: "I agree to receive Karvon news by email",
    sending: "Sending...",
    subscribe: "Subscribe",
    success: "Thanks! You're subscribed.",
    duplicate: "This email is already subscribed.",
    error: "Something went wrong. Please try again shortly.",
  },
};

export function NewsletterSignup({
  source,
  lessonSlug,
  title,
  description,
  dark = false,
}: {
  source: Source;
  lessonSlug?: string;
  title?: string;
  description?: string;
  dark?: boolean;
}) {
  const { language } = useLanguage();
  const c = TEXT[language];
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const consentId = useId();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent || status === "loading") return;
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name || undefined, consent, source, lessonSlug, company }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (data.ok) {
        setStatus("success");
        track("subscribe", { source });
      } else if (data.error === "duplicate") {
        setStatus("duplicate");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`flex items-center gap-2 text-sm font-semibold ${dark ? "text-slate-200" : "text-(--color-teal)"}`}
      >
        <CheckCircle2 size={18} />
        {c.success}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <p className={`text-sm font-bold ${dark ? "text-white" : "text-(--color-slate)"}`}>
          {title ?? c.defaultTitle}
        </p>
        <p className={`mt-1 text-xs ${dark ? "text-slate-400" : "text-(--color-slate)/60"}`}>
          {description ?? c.defaultDescription}
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={c.emailPlaceholder}
          className={`flex-1 rounded-full border px-4 py-2.5 text-sm outline-none ${
            dark
              ? "border-white/15 bg-white/5 text-white placeholder:text-slate-500 focus:border-white/40"
              : "border-(--color-hairline) bg-white text-(--color-slate) focus:border-(--color-teal)"
          }`}
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={c.namePlaceholder}
          className={`flex-1 rounded-full border px-4 py-2.5 text-sm outline-none ${
            dark
              ? "border-white/15 bg-white/5 text-white placeholder:text-slate-500 focus:border-white/40"
              : "border-(--color-hairline) bg-white text-(--color-slate) focus:border-(--color-teal)"
          }`}
        />
      </div>

      {/* Honeypot field — hidden from real visitors, bots tend to fill every input. */}
      <input
        type="text"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <label
        htmlFor={consentId}
        className={`flex items-start gap-2 text-xs ${dark ? "text-slate-400" : "text-(--color-slate)/60"}`}
      >
        <input
          id={consentId}
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5"
        />
        {c.consent}
      </label>

      <button
        type="submit"
        disabled={!consent || status === "loading"}
        className="flex items-center justify-center gap-2 self-start rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        <Mail size={15} />
        {status === "loading" ? c.sending : c.subscribe}
      </button>

      {status === "duplicate" && (
        <p className="text-xs font-semibold text-(--color-amber)">{c.duplicate}</p>
      )}
      {status === "error" && <p className="text-xs font-semibold text-red-500">{c.error}</p>}
    </form>
  );
}
