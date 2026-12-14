import { PortfolioProject, ProjectCategory, SiteSetting } from "../src/models";
import { DEFAULT_PAGE_CONFIGS } from "../src/lib/site-defaults";
import { slugify } from "../src/lib/slug";

const PROJECT_CATEGORIES = ["Web Applications", "Mobile Applications", "AI Applications"];

const PROJECTS = [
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

export async function seedWorkPage() {
  for (const name of PROJECT_CATEGORIES) {
    const slug = slugify(name);
    await ProjectCategory.updateOne(
      { slug },
      { $setOnInsert: { name, slug, sortOrder: 0, status: "active" } },
      { upsert: true, runValidators: true }
    );
  }

  const defaultCat = await ProjectCategory.findOne({}).orFail();
  for (const proj of PROJECTS) {
    await PortfolioProject.updateOne(
      { slug: proj.slug },
      {
        $setOnInsert: {
          ...proj,
          categories: [defaultCat._id],
          status: "published",
          publishedAt: new Date(),
        },
      },
      { upsert: true, runValidators: true }
    );
  }

  await SiteSetting.updateOne(
    { key: "page.work" },
    { $setOnInsert: { key: "page.work", value: JSON.stringify(DEFAULT_PAGE_CONFIGS["page.work"]) } },
    { upsert: true, runValidators: true }
  );

  console.info("  ✓ Seeded Work & Case Studies Page (Categories, 4 Projects, Page Config).");
}
