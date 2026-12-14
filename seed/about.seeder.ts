import { Career, FAQ, SiteSetting, Testimonial } from "../src/models";
import { DEFAULT_PAGE_CONFIGS } from "../src/lib/site-defaults";

const FAQS = [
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

const TESTIMONIALS = [
  {
    quote: "InnoDareDevil architected our multi-tenant SaaS core with zero-downtime migrations and Playwright gates from week one.",
    authorName: "Aarav M.",
    authorRole: "CTO",
    companyName: "FinLedger Systems",
    sortOrder: 1,
  },
  {
    quote: "Their fearless approach to complex WebRTC and E2EE requirements cut our launch timeline in half.",
    authorName: "Elena R.",
    authorRole: "VP Engineering",
    companyName: "SyncPulse",
    sortOrder: 2,
  },
  {
    quote: "Direct access to senior engineers who actually build and operate their own live software made all the difference.",
    authorName: "Marcus K.",
    authorRole: "Founder",
    companyName: "CloudScope Ops",
    sortOrder: 3,
  },
];

const CAREERS = [
  {
    title: "Senior Full-Stack Engineer (Next.js / TypeScript)",
    slug: "senior-full-stack-engineer-nextjs",
    department: "Product Engineering",
    location: "Remote",
    employmentType: "full-time" as const,
    summary: "Build high-scale SaaS, real-time E2EE apps, and AI-powered web platforms with strict TypeScript and Playwright QA.",
    description: "Join InnoDareDevil's core engineering squad to architect and ship Next.js 16, React 19, Node.js, and MongoDB/PostgreSQL systems.",
    status: "open" as const,
  },
  {
    title: "Applied AI & RAG Systems Engineer",
    slug: "applied-ai-rag-systems-engineer",
    department: "AI Engineering",
    location: "Remote",
    employmentType: "full-time" as const,
    summary: "Design citation-backed RAG pipelines, vector indexing, and deterministic agent workflows across OpenAI, Claude, and Gemini.",
    description: "Build production AI copilots, structured extraction pipelines, and evaluation harnesses with strict security boundaries.",
    status: "open" as const,
  },
];

export async function seedAboutAndMiscPages() {
  for (const faq of FAQS) {
    await FAQ.updateOne(
      { question: faq.question },
      { $setOnInsert: { ...faq, status: "published" } },
      { upsert: true, runValidators: true }
    );
  }

  for (const t of TESTIMONIALS) {
    await Testimonial.updateOne(
      { authorName: t.authorName, companyName: t.companyName },
      { $setOnInsert: { ...t, status: "approved", publicationApproved: true } },
      { upsert: true, runValidators: true }
    );
  }

  for (const c of CAREERS) {
    await Career.updateOne(
      { slug: c.slug },
      { $setOnInsert: c },
      { upsert: true, runValidators: true }
    );
  }

  const pageKeys = ["page.about", "page.industries", "page.contact"] as const;
  for (const key of pageKeys) {
    await SiteSetting.updateOne(
      { key },
      { $setOnInsert: { key, value: JSON.stringify(DEFAULT_PAGE_CONFIGS[key]) } },
      { upsert: true, runValidators: true }
    );
  }

  console.info("  ✓ Seeded About, Industries, Contact, FAQs, Testimonials & Careers.");
}
