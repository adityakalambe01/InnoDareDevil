export const SEED_TARGET_IDS = [
  "all",
  "site",
  "home",
  "home.hero",
  "home.marquee",
  "home.ethos",
  "home.industries",
  "home.technologies",
  "home.process",
  "home.squadBenefits",
  "services",
  "products",
  "work",
  "insights",
  "about",
] as const;

export type SeedTarget = (typeof SEED_TARGET_IDS)[number];

export const SEED_TARGET_OPTIONS: Array<{
  id: SeedTarget;
  label: string;
  group: "Complete" | "Pages" | "Home Sections";
  description: string;
}> = [
  { id: "all", label: "Complete Website (All Pages)", group: "Complete", description: "All pages, sections, services, products, case studies, blog, FAQs & navigation." },
  { id: "site", label: "Site Settings & Navigation", group: "Pages", description: "Global site metadata, contact info, SEO defaults, and header navigation." },
  { id: "home", label: "Home Page (All Sections)", group: "Pages", description: "Hero, Marquee, Ethos, Industries, Tech Stack, Process, and Squad Benefits." },
  { id: "services", label: "Services Page", group: "Pages", description: "Service categories, 6 core engineering services, and page header." },
  { id: "products", label: "Products & IndiChat Org", group: "Pages", description: "Product categories, 4 live platforms, and product page headers." },
  { id: "work", label: "Work & Case Studies", group: "Pages", description: "Project categories, 4 architecture case studies, and work page header." },
  { id: "insights", label: "Blog & Insights", group: "Pages", description: "Blog categories, 3 engineering insight posts, and insights page header." },
  { id: "about", label: "About, Contact, FAQs & Careers", group: "Pages", description: "6 FAQs, 3 testimonials, 2 open roles, and About/Industries/Contact headers." },
  { id: "home.hero", label: "Home: Hero & KPIs", group: "Home Sections", description: "Hero headline, rotating capabilities, badge, and 4 KPI cards." },
  { id: "home.marquee", label: "Home: Trust Marquee", group: "Home Sections", description: "Scrolling ecosystem & platform trust chips." },
  { id: "home.ethos", label: "Home: Inno · Dare · Devil Ethos", group: "Home Sections", description: "3 Ethos triad cards and 3 engineering guarantee cards." },
  { id: "home.industries", label: "Home & Page: Industries", group: "Home Sections", description: "16 industry domain cards and section header." },
  { id: "home.technologies", label: "Home: Tech Stack Tabs", group: "Home Sections", description: "7 technology categories and stack chips." },
  { id: "home.process", label: "Home: 4-Step Process & Banner", group: "Home Sections", description: "4 delivery steps and the 'Ready to Build Without Fear?' CTA banner." },
  { id: "home.squadBenefits", label: "Home: Squad Benefits", group: "Home Sections", description: "6 dedicated remote squad benefit tiles." },
];
