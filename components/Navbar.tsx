"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { KarvonLogo } from "./KarvonLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const links = [
    { href: "/library", label: t.nav.lessons },
    { href: "/stories", label: t.nav.stories },
    { href: "/tools", label: t.nav.tools },
    { href: "/glossary", label: t.nav.glossary },
    { href: "/videos", label: t.nav.videos, badge: t.nav.videosBadge },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-(--color-hairline) bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0">
          <KarvonLogo />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-center gap-1.5 text-sm font-medium text-(--color-slate)/80 transition-colors hover:text-(--color-teal)"
            >
              {l.label}
              {l.badge && (
                <span className="rounded-full bg-(--color-amber)/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-(--color-amber)">
                  {l.badge}
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <a
            href="https://t.me/karvon_biz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-full bg-(--color-teal) px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {t.nav.telegram} <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-(--color-slate) lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={t.nav.openMenu}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-(--color-hairline) bg-white px-4 py-3 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm font-medium text-(--color-slate) hover:bg-(--color-sand)"
            >
              {l.label}
              {l.badge && (
                <span className="rounded-full bg-(--color-amber)/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-(--color-amber)">
                  {l.badge}
                </span>
              )}
            </Link>
          ))}
          <div className="mt-2 flex justify-center">
            <LanguageSwitcher />
          </div>
          <a
            href="https://t.me/karvon_biz"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-1 rounded-full bg-(--color-teal) px-4 py-2.5 text-sm font-semibold text-white"
          >
            {t.nav.telegram} <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
}
