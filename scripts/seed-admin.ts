import "dotenv/config";
import { db } from "@/lib/db/client";
import { hashPassword } from "@/lib/auth/password";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD env vars before running this script.");
    process.exit(1);
  }

  const existing = await db.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin ${email} already exists (role: ${existing.role}). Nothing to do.`);
    return;
  }

  const passwordHash = await hashPassword(password);
  const admin = await db.adminUser.create({
    data: { email, passwordHash, role: "owner" },
  });

  console.log(`Created owner admin: ${admin.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
