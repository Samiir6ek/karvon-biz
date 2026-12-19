import "dotenv/config";
import { randomUUID, createHash } from "node:crypto";
import { db } from "@/lib/db/client";
import type { Prisma } from "@/lib/generated/prisma/client";
import { allLessons } from "@/data/curriculum";
import { companyStories } from "@/data/companyStories";
import { generateUnsubscribeToken } from "@/lib/subscribe/token";

const EVENT_COUNT = 2000;
const SUBSCRIBER_COUNT = 50;
const DAYS_BACK = 45;

const CALCULATORS = ["added_value", "break_even", "opportunity_cost"];
const GLOSSARY_TERMS = [
  "qo'shilgan qiymat",
  "zararsizlik nuqtasi",
  "naqd pul oqimi",
  "bozor segmentatsiyasi",
  "ustunlik",
  "franshiza",
  "inflyatsiya",
];
const COUNTRIES = ["UZ", "RU", "KZ", "TR", "US"];
const DEVICES = ["desktop", "mobile", "tablet"];
const BROWSERS = ["Chrome", "Safari", "Firefox", "Edge"];
const OSES = ["Windows", "Android", "iOS", "macOS"];
const REFERRERS = ["t.me", "instagram.com", "google.com", null, null];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomPastDate(daysBack: number): Date {
  const ms = Math.random() * daysBack * 24 * 60 * 60 * 1000;
  return new Date(Date.now() - ms);
}

async function seedEvents() {
  const visitorPool = Array.from({ length: 300 }, () =>
    createHash("sha256").update(randomUUID()).digest("hex")
  );

  const rows = [];
  for (let i = 0; i < EVENT_COUNT; i++) {
    const visitorHash = pick(visitorPool);
    const sessionId = randomUUID();
    const createdAt = randomPastDate(DAYS_BACK);
    const roll = Math.random();

    let name: string;
    let path: string | null = "/";
    let props: Record<string, unknown> = {};

    if (roll < 0.45) {
      name = "pageview";
      path = pick(["/", "/library", "/tools", "/glossary", "/stories", "/videos"]);
    } else if (roll < 0.65) {
      name = "lesson_view";
      const lesson = pick(allLessons);
      path = `/bekat-${lesson.trackId}/${lesson.slug}`;
      props = { bekat: lesson.trackId, lessonSlug: lesson.slug };
    } else if (roll < 0.75) {
      name = "lesson_complete";
      const lesson = pick(allLessons);
      props = { bekat: lesson.trackId, lessonSlug: lesson.slug, timeOnPageSec: 60 + Math.floor(Math.random() * 300) };
    } else if (roll < 0.82) {
      name = "story_view";
      const story = pick(companyStories);
      path = `/stories/${story.slug}`;
      props = { storySlug: story.slug };
    } else if (roll < 0.88) {
      name = "calculator_use";
      props = { calculator: pick(CALCULATORS) };
    } else if (roll < 0.93) {
      const hasResults = Math.random() > 0.2;
      name = "glossary_search";
      props = { term: pick(GLOSSARY_TERMS), hasResults };
    } else if (roll < 0.97) {
      name = "outbound_click";
      props = { target: pick(["telegram", "instagram", "email"]) };
    } else {
      name = "cta_click";
      props = { ctaId: pick(["hero_start_lessons", "hero_join_telegram"]) };
    }

    const referrerDomain = pick(REFERRERS);

    rows.push({
      createdAt,
      name,
      path,
      referrerDomain,
      visitorHash,
      sessionId,
      country: pick(COUNTRIES),
      device: pick(DEVICES),
      browser: pick(BROWSERS),
      os: pick(OSES),
      props: props as Prisma.InputJsonValue,
    });
  }

  await db.event.createMany({ data: rows });
  console.log(`Seeded ${rows.length} fake events.`);
}

async function seedSubscribers() {
  const sources = ["footer", "lesson", "videos"] as const;
  const rows = Array.from({ length: SUBSCRIBER_COUNT }, (_, i) => {
    const createdAt = randomPastDate(DAYS_BACK);
    return {
      email: `fake-subscriber-${i}@example.com`,
      name: Math.random() > 0.5 ? `Foydalanuvchi ${i}` : null,
      source: pick([...sources]),
      lessonSlug: Math.random() > 0.5 ? pick(allLessons).slug : null,
      createdAt,
      consentAt: createdAt,
      status: Math.random() > 0.15 ? "active" : "unsubscribed",
      unsubscribeToken: generateUnsubscribeToken(),
    } as const;
  });

  await db.subscriber.createMany({ data: rows, skipDuplicates: true });
  console.log(`Seeded ${rows.length} fake subscribers.`);
}

async function main() {
  await seedEvents();
  await seedSubscribers();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
