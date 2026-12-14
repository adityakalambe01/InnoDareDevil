import { NavigationItem, SiteSetting } from "../src/models";

export async function seedSiteAndNav() {
  const navSeeds = [
    { label: "Services", href: "/services", sortOrder: 1 },
    { label: "Products", href: "/products", sortOrder: 2 },
    { label: "IndiChat Org", href: "/indichat-organization", sortOrder: 3 },
    { label: "Work", href: "/work", sortOrder: 4 },
    { label: "About", href: "/about", sortOrder: 5 },
    { label: "Insights", href: "/insights", sortOrder: 6 },
  ];

  for (const nav of navSeeds) {
    await NavigationItem.updateOne(
      { href: nav.href, label: nav.label },
      { $setOnInsert: { ...nav, target: "_self", status: "active" } },
      { upsert: true, runValidators: true }
    );
  }

  const globalSettings: Array<{ key: string; value: string }> = [
    { key: "site.name", value: "InnoDareDevil" },
    { key: "site.tagline", value: "Dare to Innovate. Build Beyond." },
    { key: "site.description", value: "Innovative, Challenge-Ready, Fearless Software & AI Engineering." },
    { key: "contact.email", value: "hello@innodaredevil.com" },
    { key: "contact.location", value: "Global Remote · India & US Overlap" },
    { key: "seo.defaultTitle", value: "InnoDareDevil | Fearless Software, AI Engineering & Flagship Platforms" },
    {
      key: "seo.defaultDescription",
      value: "Custom software, AI systems, SaaS, and cloud platforms proven by IndiChat for Organization, IndiChat, ServerHeartbeat, and GitSQL.",
    },
  ];

  for (const setting of globalSettings) {
    await SiteSetting.updateOne(
      { key: setting.key },
      { $setOnInsert: setting },
      { upsert: true, runValidators: true }
    );
  }

  console.info("  ✓ Seeded global site settings & navigation.");
}
