import mongoose from "mongoose";
import { connectToDatabase } from "../src/lib/mongodb";
import { seedAdminFromEnv } from "../src/lib/auth/seed-admin";
import {
  BlogCategory,
  BlogPost,
  Career,
  FAQ,
  NavigationItem,
  PortfolioProject,
  Product,
  ProductCategory,
  ProjectCategory,
  Service,
  ServiceCategory,
  SiteSetting,
  Testimonial,
} from "../src/models";
import { seedSiteAndNav } from "./site.seeder";
import { seedHomePage } from "./home.seeder";
import { seedServicesPage } from "./services.seeder";
import { seedProductsPage } from "./products.seeder";
import { seedWorkPage } from "./work.seeder";
import { seedInsightsPage } from "./insights.seeder";
import { seedAboutAndMiscPages } from "./about.seeder";

async function clearSeededContent() {
  await Promise.all([
    Product.deleteMany({}),
    Service.deleteMany({}),
    PortfolioProject.deleteMany({}),
    BlogPost.deleteMany({}),
    FAQ.deleteMany({}),
    Testimonial.deleteMany({}),
    Career.deleteMany({}),
    NavigationItem.deleteMany({}),
    SiteSetting.deleteMany({
      key: mongoose.trusted({ $nin: ["site.maintenanceEnabled", "site.maintenanceMessage", "site.maintenanceEta"] }),
    }),
    ServiceCategory.deleteMany({}),
    ProductCategory.deleteMany({}),
    ProjectCategory.deleteMany({}),
    BlogCategory.deleteMany({}),
  ]);
  console.info("OVERRIDE_SEED_DATA=true: cleared existing content & page settings before reseeding.");
}

async function main() {
  const seedEnabled =
    ["true", "1", "yes"].includes((process.env.SEED_DATA || "").trim().toLowerCase()) ||
    process.env.ALLOW_DEMO_SEED === "1";

  if (!seedEnabled) {
    throw new Error("Seed blocked. Set SEED_DATA=true in your environment to continue.");
  }

  const overrideSeedData = ["true", "1", "yes"].includes(
    (process.env.OVERRIDE_SEED_DATA || "").trim().toLowerCase()
  );

  await connectToDatabase();
  console.info("Starting InnoDareDevil database seeder...");

  // 1. Seed or conditionally reset Admin User (controlled by RESET_ADMIN_CREDENTIALS)
  const adminResult = await seedAdminFromEnv();
  console.info(`  ✓ Admin user [${adminResult.email}]: ${adminResult.action}.`);

  // 2. Optionally clear old content data when OVERRIDE_SEED_DATA=true
  if (overrideSeedData) {
    await clearSeededContent();
  }

  // 3. Seed one-by-one page data into MongoDB
  await seedSiteAndNav();
  await seedHomePage();
  await seedServicesPage();
  await seedProductsPage();
  await seedWorkPage();
  await seedInsightsPage(adminResult.email);
  await seedAboutAndMiscPages();

  console.info("All page seeders completed successfully.");
}

main()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    if (mongoose.default.connection.readyState !== 0) await mongoose.default.disconnect();
  });
