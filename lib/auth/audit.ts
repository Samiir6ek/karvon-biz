import { db } from "@/lib/db/client";
import type { Prisma } from "@/lib/generated/prisma/client";

export function logAdminAction(
  adminEmail: string,
  action: string,
  detail?: Prisma.InputJsonValue,
  ip?: string | null
) {
  return db.adminAuditLog
    .create({ data: { adminEmail, action, detail, ip: ip ?? null } })
    .catch((error) => console.error("[audit] failed to log", action, error));
}
