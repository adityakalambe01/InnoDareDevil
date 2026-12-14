import { connectToDatabase } from "../src/lib/mongodb";
import { seedAdminFromEnv } from "../src/lib/auth/seed-admin";
import {
  AdminUser,
  BlogCategory,
  BlogPost,
  FAQ,
  PortfolioProject,
  Product,
  ProductCategory,
  ProjectCategory,
  Service,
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
    featured: true,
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
    featured: true,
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
    featured: true,
    sortOrder: 4,
    technologies: ["PostgreSQL Wire v3.0", "TypeScript", "Go", "GitHub"],
  },
];

const serviceSeeds = [
  {
    title: "Product Engineering",
    slug: "product-engineering",
    summary: "Next.js, React, Angular & mobile builds engineered for rapid iteration, high conversion, and crisp UX.",
    body: "Full-lifecycle web and mobile engineering from architecture scoping and typed APIs to Playwright-verified production releases.",
    sortOrder: 1,
    featured: true,
    technologies: ["Next.js 16", "React 19", "TypeScript", "React Native"],
  },
  {
    title: "SaaS Platforms",
    slug: "saas",
    summary: "Workspace isolation, 8-tier RBAC, onboarding gates, subscription billing, and immutable audit logs.",
    body: "Multi-tenant SaaS architectures with strict tenant boundaries, role-based access control, billing webhooks, and compliance-ready audit trails.",
    sortOrder: 2,
    featured: true,
    technologies: ["Node.js", "PostgreSQL", "MongoDB", "Zod"],
  },
  {
    title: "Applied AI Systems",
    slug: "ai",
    summary: "Citation-backed RAG retrieval, custom LLM copilots, vector DBs, and workflow agents with deterministic guardrails.",
    body: "Production AI engineering combining OpenAI, Anthropic Claude, and Google Gemini with vector indexing, source citations, and strict validation.",
    sortOrder: 3,
    featured: true,
    technologies: ["OpenAI", "Claude", "Gemini", "LangChain"],
  },
  {
    title: "Cloud & DevOps",
    slug: "cloud",
    summary: "Docker/Kubernetes clusters, Terraform IaC, programmable DNS zone APIs, cron watchdogs, and CI/CD.",
    body: "Automated cloud infrastructure, container orchestration, zero-downtime deployments, and continuous telemetry monitoring.",
    sortOrder: 4,
    featured: true,
    technologies: ["Docker", "Kubernetes", "AWS", "Terraform"],
  },
  {
    title: "E2EE & WebRTC",
    slug: "realtime",
    summary: "Low-latency chat, P2P HD voice/video meetings, collaborative docs, and device-side locking.",
    body: "Real-time communication systems built with WebSockets, WebRTC peer-to-peer media, and end-to-end device-side encryption.",
    sortOrder: 5,
    featured: true,
    technologies: ["WebRTC", "WebSockets", "E2EE", "Redis"],
  },
  {
    title: "Dedicated Squads & QA",
    slug: "squads",
    summary: "Senior full-stack builders integrated with your backlog, Playwright E2E, and OWASP security checks.",
    body: "Embedded engineering squads under mutual NDA delivering weekly demos, peer-reviewed PRs, and 100% repository IP ownership.",
    sortOrder: 6,
    featured: true,
    technologies: ["Playwright", "OWASP", "GitHub Actions", "TypeScript"],
  },
];

const projectSeeds = [
  {
    title: "IndiChat Organization: Unifying 5 Team Tools in 1 Private App",
    slug: "indichat-organization-workspace",
    summary: "Combining channels, huddles, browser video with waiting rooms, live docs/Kanban, and consent-first 12-digit IT help under one E2EE roof.",
    challenge: "Teams were fragmenting across five separate subscriptions while leaking sensitive work context into personal messaging apps.",
    solution: "Engineered a unified 5-in-1 E2EE workspace with strict Personal-vs-Work separation, browser WebRTC rooms, live collaborative docs, and a 12-digit consent-first IT help protocol.",
    technologies: ["Next.js", "WebRTC", "E2EE", "TypeScript"],
    featured: true,
    isSample: false,
  },
  {
    title: "GitSQL: PostgreSQL Wire v3.0 Protocol Over GitHub Repositories",
    slug: "gitsql-postgres-wire-over-github",
    summary: "Implementing :5432/:6432 wire compatibility, PR-based schema diffs, and 8-tier RBAC so teams query Git repos like standard Postgres.",
    challenge: "Developers wanted full relational SQL and standard Postgres tooling backed directly by customer-owned GitHub repositories.",
    solution: "Built a PostgreSQL Wire v3.0 engine storing partitioned JSON table pages and B-tree indexes in Git with PR schema diffs and SHA-256 audit chains.",
    technologies: ["PostgreSQL Wire v3.0", "Go", "TypeScript", "GitHub"],
    featured: true,
    isSample: false,
  },
  {
    title: "ServerHeartbeat: Multi-Resolver DNS & Self-Hosted Probe Telemetry",
    slug: "server-heartbeat-telemetry-hub",
    summary: "Unified HTTP/TCP/SSL probes, Cloudflare/DigitalOcean/Porkbun DNS automation, and cron watchdogs with sub-40ms check pipelines.",
    challenge: "Infrastructure teams needed unified uptime probes, DNS propagation checks, and cron dead-man switches without SaaS vendor lock-in.",
    solution: "Shipped a self-hosted telemetry hub with multi-resolver DNS APIs, HMAC auto-remediation webhooks, and sub-40ms probe pipelines.",
    technologies: ["Node.js", "Docker", "DNS APIs", "Prometheus"],
    featured: true,
    isSample: false,
  },
  {
    title: "Multi-Tenant B2B SaaS Reference Stack with Zod & Audit Trails",
    slug: "multi-tenant-saas-reference-stack",
    summary: "A hardened Next.js + MongoDB/PostgreSQL blueprint featuring strict tenant isolation, SHA-256 audit logs, and Playwright CI gates.",
    challenge: "Fast-moving B2B startups often accumulate RBAC leaks and schema drift when scaling from MVP to enterprise customers.",
    solution: "Designed a reusable multi-tenant SaaS reference architecture with Zod boundary validation, 8-tier RBAC, and automated Playwright E2E regression gates.",
    technologies: ["Next.js 16", "MongoDB", "Zod", "Playwright"],
    featured: true,
    isSample: true,
  },
];

const blogSeeds = [
  {
    title: "Why We Built 5 Team Tools Into One E2EE App",
    slug: "why-we-built-5-team-tools-into-one-e2ee-app",
    excerpt: "Separating personal chats from work while unifying channels, WebRTC meetings, live docs/Kanban, and consent-first 12-digit IT help.",
    content: "Modern teams juggle five disconnected subscriptions: chat, audio huddles, video meetings, collaborative docs/Kanban, and remote IT screen support. In IndiChat for Organization, we unified all five inside an ad-free, end-to-end encrypted workspace with strict Personal-vs-Work separation and a 12-digit consent-first IT help protocol.",
    readTimeMinutes: 6,
    featured: true,
    tags: ["E2EE", "WebRTC", "Workspace"],
  },
  {
    title: "Running PostgreSQL Wire v3.0 Over GitHub Repos",
    slug: "running-postgresql-wire-over-github-repos",
    excerpt: "How GitSQL brings PR-based schema diffs, branch isolation, and 8-tier RBAC to standard :5432/:6432 SQL clients.",
    content: "GitSQL treats your GitHub repository as the durable source of truth while exposing a PostgreSQL Wire v3.0 interface on ports :5432 and :6432. Schema changes flow through pull requests with automated diffs, and every query passes through an 8-tier RBAC boundary.",
    readTimeMinutes: 8,
    featured: true,
    tags: ["PostgreSQL", "GitSQL", "Databases"],
  },
  {
    title: "Zero-Fear Production Guardrails for Next.js & RAG",
    slug: "zero-fear-production-guardrails-nextjs-rag",
    excerpt: "Why Zod boundary validation, HTTP-only cookies, cited RAG retrieval, and Playwright E2E gates prevent costly regressions.",
    content: "Shipping fast only works when your trust boundaries are unbreakable. We enforce Zod validation on every route handler, HTTP-only strict session cookies, citation-grounded RAG responses so models never hallucinate unverified facts, and Playwright E2E checks before every release.",
    readTimeMinutes: 7,
    featured: true,
    tags: ["Next.js", "RAG", "Security"],
  },
];

const faqSeeds = [
  {
    question: "What does InnoDareDevil specialize in?",
    answer: "We engineer custom web & mobile products, multi-tenant SaaS platforms, citation-backed Applied AI/RAG systems, real-time WebRTC/E2EE apps, and Cloud/DevOps infrastructure—proven by our 4 live in-house platforms.",
    sortOrder: 1,
  },
  {
    question: "What engagement models do you offer?",
    answer: "You can engage us for a Dedicated Engineering Squad (embedded in your sprints), Fixed-Scope MVP/Product Delivery, or an Architecture & AI Acceleration Sprint.",
    sortOrder: 2,
  },
  {
    question: "How quickly can a dedicated squad start?",
    answer: "Once technical scoping is aligned, we allocate senior builders and start repository setup within 48 hours.",
    sortOrder: 3,
  },
  {
    question: "Do you sign an NDA, and who owns the source code & IP?",
    answer: "Yes—we sign a mutual NDA from day one, and you retain 100% ownership of all source code, database schemas, cloud accounts, and intellectual property.",
    sortOrder: 4,
  },
  {
    question: "How do you guarantee code quality and security?",
    answer: "Every build uses strict TypeScript, Zod schema validation at API boundaries, RBAC & CSRF protections, peer code reviews, and automated Playwright E2E regression gates.",
    sortOrder: 5,
  },
  {
    question: "Can we adopt IndiChat for Organization for our company?",
    answer: "Yes! IndiChat for Organization is live on the web with channels, huddles, browser video meetings, live docs/Kanban, and consent-first 12-digit IT help. Visit our IndiChat Org spotlight page or contact us for team rollout.",
    sortOrder: 6,
  },
];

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

  // 1. Seed or optionally reset Admin User from env (controlled by RESET_ADMIN_CREDENTIALS)
  const adminResult = await seedAdminFromEnv();
  console.info(`Admin user [${adminResult.email}]: ${adminResult.action}.`);

  const adminUser = await AdminUser.findOne({ email: adminResult.email }).orFail();

  // 2. Optionally delete old seeded content collections when OVERRIDE_SEED_DATA=true
  if (overrideSeedData) {
    await Promise.all([
      Product.deleteMany({}),
      Service.deleteMany({}),
      PortfolioProject.deleteMany({}),
      BlogPost.deleteMany({}),
      FAQ.deleteMany({}),
      ServiceCategory.deleteMany({}),
      ProductCategory.deleteMany({}),
      ProjectCategory.deleteMany({}),
      BlogCategory.deleteMany({}),
    ]);
    console.info("OVERRIDE_SEED_DATA=true: cleared existing content collections before reseeding.");
  }

  // 2. Seed Taxonomies
  for (const { model, names } of taxonomySeeds) {
    for (const name of names) {
      const slug = slugify(name);
      await model.updateOne(
        { slug },
        { $setOnInsert: { name, slug, sortOrder: 0, status: "active" } },
        { upsert: true, runValidators: true }
      );
    }
  }

  const defaultServiceCat = await ServiceCategory.findOne({}).orFail();
  const defaultBlogCat = await BlogCategory.findOne({}).orFail();
  const defaultProjectCat = await ProjectCategory.findOne({}).orFail();

  // 3. Seed Live Products
  for (const product of liveProductSeeds) {
    await Product.updateOne(
      { slug: product.slug },
      { $setOnInsert: { ...product, publishedAt: new Date() } },
      { upsert: true, runValidators: true }
    );
  }

  // 4. Seed Services
  for (const service of serviceSeeds) {
    await Service.updateOne(
      { slug: service.slug },
      {
        $setOnInsert: {
          ...service,
          category: defaultServiceCat._id,
          status: "published",
          publishedAt: new Date(),
        },
      },
      { upsert: true, runValidators: true }
    );
  }

  // 5. Seed Portfolio / Case Studies
  for (const project of projectSeeds) {
    await PortfolioProject.updateOne(
      { slug: project.slug },
      {
        $setOnInsert: {
          ...project,
          category: defaultProjectCat._id,
          status: "published",
          publishedAt: new Date(),
        },
      },
      { upsert: true, runValidators: true }
    );
  }

  // 6. Seed Blog Posts / Insights
  for (const post of blogSeeds) {
    await BlogPost.updateOne(
      { slug: post.slug },
      {
        $setOnInsert: {
          ...post,
          category: defaultBlogCat._id,
          author: adminUser._id,
          status: "published",
          publishedAt: new Date(),
        },
      },
      { upsert: true, runValidators: true }
    );
  }

  // 7. Seed FAQs
  for (const faq of faqSeeds) {
    await FAQ.updateOne(
      { question: faq.question },
      { $setOnInsert: { ...faq, status: "published" } },
      { upsert: true, runValidators: true }
    );
  }

  console.info("Full database seed completed (Admin, Taxonomies, Products, Services, Portfolio, Blog, FAQs).");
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
