import { z } from "zod";

export const SUBSCRIBE_SOURCES = ["footer", "lesson", "videos"] as const;

export const subscribeRequestSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  name: z.string().trim().max(200).optional(),
  consent: z.literal(true, {
    error: "Yangiliklarni olishga rozilik bildirishingiz kerak.",
  }),
  source: z.enum(SUBSCRIBE_SOURCES),
  lessonSlug: z.string().max(100).optional(),
});

export type SubscribeRequest = z.infer<typeof subscribeRequestSchema>;
