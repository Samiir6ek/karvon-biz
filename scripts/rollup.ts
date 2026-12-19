import "dotenv/config";
import { db } from "@/lib/db/client";
import { rollupDay } from "@/lib/analytics/rollup";

rollupDay()
  .then(() => console.log("Rollup complete."))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
