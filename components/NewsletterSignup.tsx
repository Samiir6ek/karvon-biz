"use client";

import { useId, useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import { track } from "@/lib/analytics/track";
import type { SUBSCRIBE_SOURCES } from "@/lib/subscribe/schema";

type Source = (typeof SUBSCRIBE_SOURCES)[number];

type Status = "idle" | "loading" | "success" | "duplicate" | "error";

export function NewsletterSignup({
  source,
  lessonSlug,
  title = "Yangiliklardan xabardor bo‘ling",
  description = "Yangi darslar va foydali maqolalar haqida birinchilardan bo‘lib bilib oling.",
  dark = false,
}: {
  source: Source;
  lessonSlug?: string;
  title?: string;
  description?: string;
  dark?: boolean;
}) {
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
        Rahmat! Obuna bo‘ldingiz.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <p className={`text-sm font-bold ${dark ? "text-white" : "text-(--color-slate)"}`}>
          {title}
        </p>
        <p className={`mt-1 text-xs ${dark ? "text-slate-400" : "text-(--color-slate)/60"}`}>
          {description}
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@misol.uz"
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
          placeholder="Ismingiz (ixtiyoriy)"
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
        Karvon yangiliklarini emailga olishga roziman
      </label>

      <button
        type="submit"
        disabled={!consent || status === "loading"}
        className="flex items-center justify-center gap-2 self-start rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        <Mail size={15} />
        {status === "loading" ? "Yuborilmoqda..." : "Obuna bo‘lish"}
      </button>

      {status === "duplicate" && (
        <p className="text-xs font-semibold text-(--color-amber)">
          Bu email allaqachon obuna bo‘lgan.
        </p>
      )}
      {status === "error" && (
        <p className="text-xs font-semibold text-red-500">
          Xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring.
        </p>
      )}
    </form>
  );
}
