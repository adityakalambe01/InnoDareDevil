import { connectToDatabase } from "../src/lib/mongodb";
import {
  BlogCategory,
  Product,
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

const liveProductSeeds = [
  {
    name: "IndiChat for Organization",
    slug: "indichat-organization",
    summary:
      "5-in-1 private team workspace unifying Channels & 1-Click Voice Huddles, Browser Video Meetings, Live Docs & Kanban Boards, and Consent-First 12-Digit Remote Help.",
    description:
      "IndiChat for Organization replaces separate chat, voice, video meeting, document, task, and remote IT help tools inside one clean, ad-free E2EE workspace while isolating personal chats from company channels.",
    lifecycleStatus: "live" as const,
    publicationStatus: "published" as const,
    productUrl: "https://www.indichat.info/organization",
    featured: true,
    sortOrder: 1,
    technologies: ["Next.js", "WebRTC", "E2EE", "TypeScript"],
    features: [
      { title: "Channels & 1-Click Huddles", description: "Organized topic rooms, threads, and instant drop-in voice." },
      { title: "Browser Video & Breakouts", description: "Waiting rooms, live captions, and breakout rooms." },
      { title: "Live Docs, Kanban & Calendars", description: "Simultaneous co-editing and status boards beside chat." },
      { title: "12-Digit Consent-First Help", description: "Explicit employee Approve prompt and 1-tap disconnect." },
    ],
  },
  {
    name: "IndiChat",
    slug: "indichat",
    summary:
      "Private real-time messaging & calling with Liquid Glass UI, Sent/Delivered/Read ticks, P2P WebRTC HD calls, 24h Moments, Circles, IndiChat ₹ Pay, and 60-digit safety checks.",
    description:
      "v1.0 released across 6+ OS with biometric passkeys, end-to-end encrypted messaging, WebRTC HD voice/video calls, and integrated IndiChat ₹ Pay.",
    lifecycleStatus: "live" as const,
    publicationStatus: "published" as const,
    productUrl: "https://www.indichat.info/",
    featured: false,
    sortOrder: 2,
    technologies: ["React Native", "Electron", "WebRTC", "E2EE"],
  },
  {
    name: "ServerHeartbeat",
    slug: "server-heartbeat",
    summary:
      "Self-hosted monitoring, DNS & cron hub: HTTP(S)/TCP/SSL & JSON /health probes, multi-resolver DNS propagation, zone APIs, Dead-Man's Switch /hb/<token>, and HMAC auto-remediation.",
    description:
      "Self-hosted observability and telemetry hub combining deep uptime probes, Cloudflare/DigitalOcean/Porkbun DNS zone control, Docker host metrics, and mobile OTA distribution.",
    lifecycleStatus: "live" as const,
    publicationStatus: "published" as const,
    productUrl: "https://server-heartbeat.innodaredevil.com/",
    featured: false,
    sortOrder: 3,
    technologies: ["Node.js", "Docker", "Prometheus", "DNS APIs"],
  },
  {
    name: "GitSQL",
    slug: "git-sql",
    summary:
      "Relational SQL databases stored inside your own GitHub repositories with PostgreSQL Wire v3.0 (:5432/:6432), branch PR schema diffs, 8-tier RBAC, and SHA-256 audit chain.",
    description:
      "Stores schemas, partitioned JSON table pages, and B-tree indexes inside repositories customers own, with zero external AI dependencies and official Node/Python/Go SDKs.",
    lifecycleStatus: "live" as const,
    publicationStatus: "published" as const,
    productUrl: "https://git-sql.innodaredevil.com/",
    featured: false,
    sortOrder: 4,
    technologies: ["PostgreSQL Wire v3.0", "TypeScript", "Go", "GitHub"],
  },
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

  if (process.env.SEED_LIVE_PRODUCTS === "1") {
    for (const product of liveProductSeeds) {
      await Product.updateOne(
        { slug: product.slug },
        { $setOnInsert: { ...product, publishedAt: new Date() } },
        { upsert: true, runValidators: true },
      );
    }
    console.info("Opt-in live product seed completed (IndiChat Org, IndiChat, ServerHeartbeat, GitSQL).");
  }

  console.info("Development taxonomy seed completed. No admin users were created.");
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
