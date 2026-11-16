import { connectToDatabase } from "../src/lib/mongodb";
import {
  BlogCategory,
  ProductCategory,
  ProjectCategory,
  ServiceCategory,
} from "../src/models";
import { slugify } from "../src/lib/slug";

const taxonomySeeds = [
  { model: ServiceCategory, names: ["Web Development", "Artificial Intelligence", "Digital Products"] },
  { model: ProductCategory, names: ["SaaS", "AI Tools", "Digital Platforms"] },
  { model: ProjectCategory, names: ["Web Applications", "Mobile Applications", "AI Applications"] },
  { model: BlogCategory, names: ["Engineering", "Artificial Intelligence", "Product Design"] },
];

async function main() {
  if (process.env.NODE_ENV === "production" || process.env.ALLOW_DEMO_SEED !== "1") {
    throw new Error("Seed blocked. Set ALLOW_DEMO_SEED=1 in a non-production environment to continue.");
  }

  await connectToDatabase();

  for (const { model, names } of taxonomySeeds) {
    for (const name of names) {
      const slug = slugify(name);
      await model.updateOne(
        { slug },
        { $setOnInsert: { name, slug, sortOrder: 0, status: "active" } },
        { upsert: true, runValidators: true },
      );
    }
  }

  console.info("Development taxonomy seed completed. No admin users or public content were created.");
}

main()
  .catch((error: unknown) => {
    console.error("Development seed failed:", error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    if (mongoose.default.connection.readyState !== 0) await mongoose.default.disconnect();
  });
