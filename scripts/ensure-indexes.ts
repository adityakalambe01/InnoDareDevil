import { connectToDatabase } from "../src/lib/mongodb";
import { createDeclaredIndexes } from "../src/lib/database/indexes";

async function main() {
  await connectToDatabase();
  await createDeclaredIndexes();
  console.info("Declared MongoDB indexes created. Existing undeclared indexes were not dropped.");
}

main()
  .catch((error: unknown) => {
    console.error("Index provisioning failed:", error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    if (mongoose.default.connection.readyState !== 0) await mongoose.default.disconnect();
  });
