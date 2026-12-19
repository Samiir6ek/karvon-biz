import type { Prisma } from "@/lib/generated/prisma/client";

export type SubscriberFilters = {
  q?: string;
  status?: "active" | "unsubscribed";
  source?: string;
  from?: string;
  to?: string;
};

export function buildSubscriberWhere(filters: SubscriberFilters): Prisma.SubscriberWhereInput {
  const where: Prisma.SubscriberWhereInput = {};

  if (filters.q) {
    where.OR = [
      { email: { contains: filters.q, mode: "insensitive" } },
      { name: { contains: filters.q, mode: "insensitive" } },
    ];
  }
  if (filters.status) where.status = filters.status;
  if (filters.source) where.source = filters.source;
  if (filters.from || filters.to) {
    where.createdAt = {
      ...(filters.from ? { gte: new Date(`${filters.from}T00:00:00.000Z`) } : {}),
      ...(filters.to ? { lte: new Date(`${filters.to}T23:59:59.999Z`) } : {}),
    };
  }

  return where;
}

export function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
