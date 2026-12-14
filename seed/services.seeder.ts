import { Service, ServiceCategory, SiteSetting } from "../src/models";
import { DEFAULT_PAGE_CONFIGS } from "../src/lib/site-defaults";
import { slugify } from "../src/lib/slug";

const SERVICE_CATEGORIES = ["Web Development", "Artificial Intelligence", "Digital Products"];

const SERVICES = [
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

export async function seedServicesPage() {
  for (const name of SERVICE_CATEGORIES) {
    const slug = slugify(name);
    await ServiceCategory.updateOne(
      { slug },
      { $setOnInsert: { name, slug, sortOrder: 0, status: "active" } },
      { upsert: true, runValidators: true }
    );
  }

  const defaultCat = await ServiceCategory.findOne({}).orFail();
  for (const svc of SERVICES) {
    await Service.updateOne(
      { slug: svc.slug },
      {
        $setOnInsert: {
          ...svc,
          category: defaultCat._id,
          status: "published",
          publishedAt: new Date(),
        },
      },
      { upsert: true, runValidators: true }
    );
  }

  await SiteSetting.updateOne(
    { key: "page.services" },
    { $setOnInsert: { key: "page.services", value: JSON.stringify(DEFAULT_PAGE_CONFIGS["page.services"]) } },
    { upsert: true, runValidators: true }
  );

  console.info("  ✓ Seeded Services Page (Categories, 6 Services, Page Config).");
}
