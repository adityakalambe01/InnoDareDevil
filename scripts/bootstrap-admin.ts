import { connectToDatabase } from "../src/lib/mongodb";
import { seedAdminFromEnv } from "../src/lib/auth/seed-admin";

async function main() {
  if (process.env.ALLOW_ADMIN_BOOTSTRAP !== "1") {
    throw new Error("Bootstrap blocked. Set ALLOW_ADMIN_BOOTSTRAP=1 explicitly for this operation.");
  }

  const resetMode =
    process.argv.includes("--reset") || process.env.RESET_ADMIN_PASSWORD === "1";

  await connectToDatabase();
  const result = await seedAdminFromEnv({ forceReset: resetMode });

  if (result.action === "skipped") {
    throw new Error(
      "Bootstrap refused: an admin account already exists. Set RESET_ADMIN_CREDENTIALS=true or use `npm run auth:reset`."
    );
  }

  console.info(`Admin account ${result.action} for ${result.email}.`);
}

main()
  .catch((error: unknown) => {
    console.error("Admin bootstrap failed:", error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    if (mongoose.default.connection.readyState !== 0) await mongoose.default.disconnect();
  });
