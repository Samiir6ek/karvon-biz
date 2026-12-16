import type { MetadataRoute } from "next";
import { allLessons } from "@/data/curriculum";
import { companyStories } from "@/data/companyStories";

const BASE_URL = "https://karvon-biz.uz";

const STATIC_PAGES = ["/library", "/stories", "/tools", "/glossary", "/videos", "/companies"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, priority: 1 },
    ...STATIC_PAGES.map((path) => ({ url: `${BASE_URL}${path}` })),
  ];

  const storyRoutes: MetadataRoute.Sitemap = companyStories.map((story) => ({
    url: `${BASE_URL}/stories/${story.slug}`,
  }));

  const lessonRoutes: MetadataRoute.Sitemap = allLessons.map((lesson) => ({
    url: `${BASE_URL}/bekat-${lesson.trackId}/${lesson.slug}`,
  }));

  return [...staticRoutes, ...storyRoutes, ...lessonRoutes];
}
