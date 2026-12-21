import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { getCompanyStory } from "@/data/companyStories";
import { EventOnMount } from "@/components/analytics/EventOnMount";
import { FallbackLanguageBadge } from "@/components/i18n/FallbackLanguageBadge";

export default async function CompanyStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getCompanyStory(slug);
  if (!story) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <EventOnMount name="story_view" props={{ storySlug: slug }} />
      <Link
        href="/stories"
        className="mb-8 flex items-center gap-1.5 text-sm font-semibold text-(--color-slate)/60 hover:text-(--color-teal)"
      >
        <ArrowLeft size={15} /> Hafta Hikoyasi
      </Link>

      <FallbackLanguageBadge className="mb-6" />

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

      <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-(--color-slate)">
        {story.title}
      </h1>
      <p className="mt-3 text-base text-(--color-slate)/70">{story.subtitle}</p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {story.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-(--color-hairline) bg-(--color-sand) p-4"
          >
            <p className="font-numeric text-lg font-extrabold text-(--color-teal)">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-(--color-slate)/60">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="font-heading text-sm font-bold tracking-wide text-(--color-slate)/50">
          VAQT CHIZIG‘I
        </h2>
        <div className="mt-4 flex flex-col gap-4 border-l-2 border-(--color-hairline) pl-5">
          {story.timeline.map((entry) => (
            <div key={entry.period}>
              <p className="font-heading text-sm font-bold text-(--color-amber)">
                {entry.period}
              </p>
              <p className="mt-0.5 text-sm text-(--color-slate)/70">{entry.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-10">
        {story.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-heading text-lg font-bold text-(--color-slate)">
              {section.heading}
            </h2>
            <div className="mt-3 flex flex-col gap-4 text-(--color-slate)/70">
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {section.glossary && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#E7E0D5] bg-(--color-sand) p-4">
                <BookOpen size={17} className="mt-0.5 shrink-0 text-(--color-teal)" />
                <div>
                  <p className="text-xs font-bold tracking-wide text-(--color-teal)">
                    KARVON LUG‘ATI • {section.glossary.term.toUpperCase()} ({section.glossary.englishTerm})
                  </p>
                  <p className="mt-1 text-sm text-(--color-slate)/70">
                    {section.glossary.definition}
                  </p>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
