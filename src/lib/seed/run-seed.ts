import mongoose from "mongoose";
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
} from "@/models";
import {
  DEFAULT_HOME_ETHOS,
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_INDUSTRIES,
  DEFAULT_HOME_MARQUEE,
  DEFAULT_HOME_PROCESS,
  DEFAULT_HOME_SQUAD_BENEFITS,
  DEFAULT_HOME_TECHNOLOGIES,
} from "@/lib/site-defaults";
import { seedSiteAndNav } from "../../../seed/site.seeder";
import { seedHomePage } from "../../../seed/home.seeder";
import { seedServicesPage } from "../../../seed/services.seeder";
import { seedProductsPage } from "../../../seed/products.seeder";
import { seedWorkPage } from "../../../seed/work.seeder";
import { seedInsightsPage } from "../../../seed/insights.seeder";
import { seedAboutAndMiscPages } from "../../../seed/about.seeder";
import { type SeedTarget } from "./targets";

export { SEED_TARGET_IDS, SEED_TARGET_OPTIONS, type SeedTarget } from "./targets";

const HOME_SECTION_DEFAULTS: Record<string, unknown> = {
  "home.hero": DEFAULT_HOME_HERO,
  "home.marquee": DEFAULT_HOME_MARQUEE,
  "home.ethos": DEFAULT_HOME_ETHOS,
  "home.industries": DEFAULT_HOME_INDUSTRIES,
  "home.technologies": DEFAULT_HOME_TECHNOLOGIES,
  "home.process": DEFAULT_HOME_PROCESS,
  "home.squadBenefits": DEFAULT_HOME_SQUAD_BENEFITS,
};

export async function runSeedTarget(
  target: SeedTarget,
  options: { override: boolean; adminEmail: string }
): Promise<{ target: SeedTarget; override: boolean; message: string }> {
  const { override, adminEmail } = options;

  // Specific home section target
  if (target in HOME_SECTION_DEFAULTS) {
    if (override) {
      await SiteSetting.deleteOne({ key: target });
    }
    await SiteSetting.updateOne(
      { key: target },
      { $setOnInsert: { key: target, value: JSON.stringify(HOME_SECTION_DEFAULTS[target]) } },
      { upsert: true, runValidators: true }
    );
    return {
      target,
      override,
      message: `${override ? "Reset and reseeded" : "Seeded missing"} section "${target}".`,
    };
  }

  if (target === "all" || target === "site") {
    if (override) {
      await Promise.all([
        NavigationItem.deleteMany({}),
        SiteSetting.deleteMany({
          key: mongoose.trusted({
            $in: [
              "site.name",
              "site.tagline",
              "site.description",
              "contact.email",
              "contact.location",
              "seo.defaultTitle",
              "seo.defaultDescription",
            ],
          }),
        }),
      ]);
    }
    await seedSiteAndNav();
    if (target === "site") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} site settings & navigation.`,
      };
    }
  }

  if (target === "all" || target === "home") {
    if (override) {
      await SiteSetting.deleteMany({ key: mongoose.trusted({ $in: Object.keys(HOME_SECTION_DEFAULTS) }) });
    }
    await seedHomePage();
    if (target === "home") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} all Home Page sections.`,
      };
    }
  }

  if (target === "all" || target === "services") {
    if (override) {
      await Promise.all([
        Service.deleteMany({}),
        ServiceCategory.deleteMany({}),
        SiteSetting.deleteOne({ key: "page.services" }),
      ]);
    }
    await seedServicesPage();
    if (target === "services") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} Services page & services.`,
      };
    }
  }

  if (target === "all" || target === "products") {
    if (override) {
      await Promise.all([
        Product.deleteMany({}),
        ProductCategory.deleteMany({}),
        SiteSetting.deleteMany({ key: mongoose.trusted({ $in: ["page.products", "page.indichatOrg"] }) }),
      ]);
    }
    await seedProductsPage();
    if (target === "products") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} Products & IndiChat Org pages.`,
      };
    }
  }

  if (target === "all" || target === "work") {
    if (override) {
      await Promise.all([
        PortfolioProject.deleteMany({}),
        ProjectCategory.deleteMany({}),
        SiteSetting.deleteOne({ key: "page.work" }),
      ]);
    }
    await seedWorkPage();
    if (target === "work") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} Work & Case Studies page.`,
      };
    }
  }

  if (target === "all" || target === "insights") {
    if (override) {
      await Promise.all([
        BlogPost.deleteMany({}),
        BlogCategory.deleteMany({}),
        SiteSetting.deleteOne({ key: "page.insights" }),
      ]);
    }
    await seedInsightsPage(adminEmail);
    if (target === "insights") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} Blog & Insights page.`,
      };
    }
  }

  if (target === "all" || target === "about") {
    if (override) {
      await Promise.all([
        FAQ.deleteMany({}),
        Testimonial.deleteMany({}),
        Career.deleteMany({}),
        SiteSetting.deleteMany({ key: mongoose.trusted({ $in: ["page.about", "page.industries", "page.contact"] }) }),
      ]);
    }
    await seedAboutAndMiscPages();
    if (target === "about") {
      return {
        target,
        override,
        message: `${override ? "Reset and reseeded" : "Seeded"} About, Contact, FAQs, Testimonials & Careers.`,
      };
    }
  }

  return {
    target: "all",
    override,
    message: `${override ? "Reset and reseeded" : "Seeded"} complete website data.`,
  };
}
