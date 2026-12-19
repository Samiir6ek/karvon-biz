import { z } from "zod";

/**
 * The only event names /api/track will accept. Keep this list and the
 * per-event prop schema in sync — nothing can send an event name or shape
 * that isn't declared here.
 */
export const EVENT_SCHEMAS = {
  pageview: z.object({}),
  lesson_view: z.object({
    bekat: z.number().int().min(1).max(5),
    lessonSlug: z.string().min(1).max(100),
  }),
  lesson_complete: z.object({
    bekat: z.number().int().min(1).max(5),
    lessonSlug: z.string().min(1).max(100),
    timeOnPageSec: z.number().int().min(0).max(24 * 60 * 60).optional(),
  }),
  story_view: z.object({
    storySlug: z.string().min(1).max(100),
  }),
  calculator_use: z.object({
    calculator: z.string().min(1).max(100),
  }),
  glossary_search: z.object({
    term: z.string().min(1).max(200),
    hasResults: z.boolean(),
  }),
  outbound_click: z.object({
    target: z.enum(["telegram", "instagram", "email"]),
  }),
  cta_click: z.object({
    ctaId: z.string().min(1).max(100),
  }),
  subscribe: z.object({
    source: z.enum(["footer", "lesson", "videos"]),
  }),
} as const;

export type EventName = keyof typeof EVENT_SCHEMAS;

export type EventProps<N extends EventName> = z.infer<(typeof EVENT_SCHEMAS)[N]>;

export const EVENT_NAMES = Object.keys(EVENT_SCHEMAS) as EventName[];

export const trackRequestSchema = z.object({
  name: z.enum(EVENT_NAMES as [EventName, ...EventName[]]),
  path: z.string().max(500).optional(),
  referrer: z.string().max(1000).optional(),
  utmSource: z.string().max(200).optional(),
  utmMedium: z.string().max(200).optional(),
  utmCampaign: z.string().max(200).optional(),
  props: z.record(z.string(), z.unknown()).optional(),
});
