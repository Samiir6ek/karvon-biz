"use client";

import Link from "next/link";
import { KarvonLogo } from "./KarvonLogo";
import { track } from "@/lib/analytics/track";
import { NewsletterSignup } from "./NewsletterSignup";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0F172A] px-6 py-10 text-slate-300">
      <div className="mx-auto mb-8 flex max-w-6xl justify-center border-b border-white/10 pb-8">
        <div className="w-full max-w-md">
          <NewsletterSignup
            source="footer"
            dark
            title={t.footer.newsletterTitleFooter}
            description={t.footer.newsletterDescription}
          />
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <KarvonLogo light />
          <p className="text-sm text-slate-400">© 2026 Karvon. {t.footer.rights}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-slate-300">
          <Link href="/library" className="transition-colors hover:text-white">
            {t.nav.lessons}
          </Link>
          <Link href="/stories" className="transition-colors hover:text-white">
            {t.nav.stories}
          </Link>
          <Link href="/tools" className="transition-colors hover:text-white">
            {t.nav.tools}
          </Link>
          <Link href="/glossary" className="transition-colors hover:text-white">
            {t.nav.glossary}
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://t.me/karvon_biz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            onClick={() => track("outbound_click", { target: "telegram" })}
            className="text-slate-400 transition-colors hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21.5 3.5 2.9 10.9c-1.1.44-1.1 1.07-.2 1.35l4.78 1.49 11.1-7c.52-.33 1-.15.6.2l-9 8.13-.35 4.9c.5 0 .72-.23.99-.5l2.38-2.3 4.94 3.64c.91.5 1.56.24 1.79-.85L23.9 5.1c.33-1.33-.51-1.93-1.4-1.6Z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/karvon.biz/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            onClick={() => track("outbound_click", { target: "instagram" })}
            className="text-slate-400 transition-colors hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="mailto:info@karvon-biz.uz"
            title="info@karvon-biz.uz"
            aria-label="Email: info@karvon-biz.uz"
            onClick={() => track("outbound_click", { target: "email" })}
            className="text-slate-400 transition-colors hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
