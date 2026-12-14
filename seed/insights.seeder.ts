import { AdminUser, BlogCategory, BlogPost, SiteSetting } from "../src/models";
import { DEFAULT_PAGE_CONFIGS } from "../src/lib/site-defaults";
import { slugify } from "../src/lib/slug";

const BLOG_CATEGORIES = ["Engineering", "Artificial Intelligence", "Product Design"];

const BLOG_POSTS = [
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

export async function seedInsightsPage(adminEmail: string) {
  for (const name of BLOG_CATEGORIES) {
    const slug = slugify(name);
    await BlogCategory.updateOne(
      { slug },
      { $setOnInsert: { name, slug, sortOrder: 0, status: "active" } },
      { upsert: true, runValidators: true }
    );
  }

  const defaultCat = await BlogCategory.findOne({}).orFail();
  const author = await AdminUser.findOne({ email: adminEmail }).orFail();

  for (const post of BLOG_POSTS) {
    await BlogPost.updateOne(
      { slug: post.slug },
      {
        $setOnInsert: {
          ...post,
          category: defaultCat._id,
          author: author._id,
          status: "published",
          publishedAt: new Date(),
        },
      },
      { upsert: true, runValidators: true }
    );
  }

  await SiteSetting.updateOne(
    { key: "page.insights" },
    { $setOnInsert: { key: "page.insights", value: JSON.stringify(DEFAULT_PAGE_CONFIGS["page.insights"]) } },
    { upsert: true, runValidators: true }
  );

  console.info("  ✓ Seeded Insights & Blog Page (Categories, 3 Posts, Page Config).");
}
