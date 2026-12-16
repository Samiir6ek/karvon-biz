import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { companyStories } from "@/data/companyStories";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Hafta Hikoyasi | Karvon",
};

export default function StoriesPage() {
  const issues = [...companyStories].sort((a, b) => b.issueNumber - a.issueNumber);

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-bold tracking-wide text-[#8C5811]">
          HAFTA HIKOYASI • YANGI RUBRIKA
        </span>
        <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-(--color-slate)">
          O‘zbekiston va jahon biznesini o‘zgartirgan real hikoyalar.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-(--color-slate)/60">
          Quruq faktlar emas — kompaniyalar qanday tug‘ilgani, qanday
          inqirozlarni yenggani va bugungi darajasiga qanday yetgani haqida
          chuqur tahlillar. Har hafta — bitta yangi hikoya.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {issues.map((story) => (
          <Link
            key={story.slug}
            href={`/stories/${story.slug}`}
            className="group rounded-2xl border border-[#E7E0D5] bg-white p-6 transition-colors hover:border-(--color-teal)/40 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-(--color-amber)/15 px-3 py-1 text-xs font-bold tracking-wide text-(--color-amber)">
                {story.issueNumber}-SON
              </span>
              <span className="text-xs font-semibold tracking-wide text-(--color-slate)/50">
                {story.category}
              </span>
              <span className="text-xs text-(--color-slate)/40">•</span>
              <span className="text-xs text-(--color-slate)/50">{story.readTime}</span>
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-(--color-slate)">
              {story.title}
            </h2>
            <p className="mt-2 text-sm text-(--color-slate)/60">{story.subtitle}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-(--color-teal)">
              Hikoyani o‘qish
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <Card className="mt-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-heading font-bold text-(--color-slate)">
            Har hafta yangi hikoyani birinchi bo‘lib o‘qing
          </p>
          <p className="mt-1 text-sm text-(--color-slate)/60">
            Telegram kanalimizga qo‘shiling — yangi son chiqqanda darhol xabar beramiz.
          </p>
        </div>
        <a
          href="https://t.me/karvon_biz"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-(--color-teal) px-5 py-2.5 text-sm font-semibold text-white"
        >
          Telegram <ArrowRight size={15} />
        </a>
      </Card>
    </div>
  );
}
