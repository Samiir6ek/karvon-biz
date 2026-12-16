import Link from "next/link";
import { Building2, Calculator, BookOpen } from "lucide-react";
import { tracks } from "@/data/curriculum";
import { TrackLessonsPanel } from "@/components/library/TrackLessonsPanel";
import { BekatRouteMap } from "@/components/BekatRouteMap";
import { ZanjiraDivider } from "@/components/UzbekPatterns";

export const metadata = {
  title: "5 Bekat — Kutubxona | Karvon",
};

const UTILITY_LINKS = [
  { href: "/stories", icon: Building2, label: "Hafta Hikoyasi" },
  { href: "/tools", icon: Calculator, label: "So‘m Kalkulyatorlari" },
  { href: "/glossary", icon: BookOpen, label: "Biznes Lug‘ati" },
];

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate)">
          Kutubxona — 5 Bekat, 25 Dars
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-(--color-slate)/60">
          Har bir Bekat 5 darsdan iborat. Dars ichida real kompaniya tahlili,
          interaktiv kalkulyator va A-Level/IB formulalari bor.
        </p>
      </div>

      <div className="mb-10">
        <ZanjiraDivider />
      </div>

      <div className="mb-12">
        <BekatRouteMap />
      </div>

      <div className="flex flex-col gap-10">
        {tracks.map((track) => (
          <section key={track.id}>
            <div className="mb-4 flex items-baseline gap-3">
              <span className="font-numeric text-sm font-bold text-(--color-amber)">
                {track.id}-BEKAT
              </span>
              <h2 className="font-heading text-xl font-bold text-(--color-slate)">
                {track.titleUz}
              </h2>
              <span className="text-sm text-(--color-slate)/50">
                {track.subtitleEn}
              </span>
            </div>

            <TrackLessonsPanel track={track} />
          </section>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center justify-center gap-3 border-t border-(--color-hairline) pt-8 sm:flex-row">
        {UTILITY_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-2 rounded-full border border-(--color-hairline) bg-white px-5 py-2.5 text-sm font-semibold text-(--color-slate) transition-colors hover:border-(--color-teal)/40 hover:text-(--color-teal)"
          >
            <link.icon size={16} />
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
