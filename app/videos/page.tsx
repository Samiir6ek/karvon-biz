import Link from "next/link";
import { PlayCircle, Clock, ArrowRight, BookOpen } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { Card } from "@/components/ui/Card";
import { ZanjiraDivider } from "@/components/UzbekPatterns";
import { NewsletterSignup } from "@/components/NewsletterSignup";

export const metadata = {
  title: "Video Darslar | Karvon",
};

const episodes = [
  {
    n: 1,
    title: "Qandolatxona va Apple siri: Qo‘shilgan qiymat",
    duration: "6–8 daqiqa",
  },
  {
    n: 2,
    title: "Yandex Go va Korzinka pul dvigatellari",
    duration: "6–8 daqiqa",
  },
  {
    n: 3,
    title: "Oqtepa Lavash oshxona tiqinlari",
    duration: "6–8 daqiqa",
  },
  {
    n: 4,
    title: "Payme va Click: Narxni kim belgilaydi?",
    duration: "6–8 daqiqa",
  },
  {
    n: 5,
    title: "Uzum va Netflix: 7 ta raqobat ustunligi",
    duration: "6–8 daqiqa",
  },
];

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <div className="mb-10 flex flex-col items-center gap-4 text-center">
        <Pill tone="amber">TEZ KUNDA</Pill>
        <h1 className="font-heading text-3xl font-extrabold text-(--color-slate) sm:text-4xl">
          Video darslar ustida ishlayapmiz
        </h1>
        <p className="max-w-lg text-(--color-slate)/60">
          Modern MBA va Acquired uslubidagi vizual tahlillar — endi o‘zbek
          tilida, 5 Bekat strukturasiga moslashtirilgan holda.
        </p>
      </div>

      <div className="mb-10">
        <ZanjiraDivider />
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {episodes.map((ep) => (
          <Card key={ep.n} className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--color-teal)/10 text-(--color-teal)">
              <PlayCircle size={22} />
            </div>
            <div className="flex-1">
              <p className="font-heading font-bold leading-snug text-(--color-slate)">
                {ep.n}. {ep.title}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <span className="flex items-center gap-1 text-xs text-(--color-slate)/50">
                  <Clock size={13} /> {ep.duration}
                </span>
                <Pill tone="amber" className="py-0.5">
                  Tez kunda
                </Pill>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-heading font-bold text-(--color-slate)">
            1-epizod chiqqanda birinchi bo‘lib bilib oling
          </p>
          <p className="mt-1 text-sm text-(--color-slate)/60">
            Telegram kanalimizga qo‘shiling — e&apos;lon darhol yetib boradi.
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="https://t.me/karvon_biz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
          >
            Telegram <ArrowRight size={15} />
          </a>
          <Link
            href="/library"
            className="flex items-center gap-2 rounded-full border border-(--color-hairline) bg-white px-5 py-2.5 text-sm font-semibold text-(--color-slate)"
          >
            <BookOpen size={15} /> Darslarni o‘qish
          </Link>
        </div>
      </Card>

      <Card className="mt-6">
        <NewsletterSignup
          source="videos"
          title="Videolar chiqqanda xabar beramiz"
          description="Emailingizni qoldiring — 1-epizod chiqqan kuni sizga yozamiz."
        />
      </Card>
    </div>
  );
}
