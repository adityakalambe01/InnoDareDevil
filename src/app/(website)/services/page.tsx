import type { Metadata } from "next";
import Link from "next/link";
import { ServicesGrid, type PublicServiceItem } from "@/components/sections/services-grid";
import { listPublishedServices } from "@/features/public-content/queries";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Explore InnoDareDevil custom software engineering, SaaS architecture, applied AI/RAG, cloud DevOps, real-time E2EE, and dedicated squad services.",
};

const ENGAGEMENT_ROWS = [
  [
    "Best Fit",
    "MVPs, v1 launches, SaaS modules, platform rebuilds",
    "Continuous roadmap delivery & embedded engineering",
    "Pre-launch hardening, RBAC/DB review & Core Web Vitals",
  ],
  [
    "Deliverables",
    "Milestone staging previews, typed APIs & automated tests",
    "Daily/weekly PRs inside your repositories & sprint cadence",
    "Prioritized remediation report + hardening pull requests",
  ],
  [
    "Ownership",
    "Mutual NDA + 100% client source & infra ownership",
    "Mutual NDA + 100% client source & infra ownership",
    "Mutual NDA + confidential review artifacts",
  ],
];

export default async function ServicesPage() {
  let dbServices: PublicServiceItem[] | undefined;
  try {
    const res = await listPublishedServices({ limit: 50, sortBy: "sortOrder", order: "asc" });
    if (res.items.length > 0) {
      dbServices = res.items.map((item) => ({
        id: item._id.toString(),
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        sortOrder: item.sortOrder,
        categoryName:
          item.category && typeof item.category === "object" && "name" in item.category
            ? String(item.category.name)
            : undefined,
      }));
    }
  } catch {
    // Graceful fallback to static preview tracks when MongoDB is unavailable
  }

  return (
    <main id="top" className="flex-1">
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav
            className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-slate-950">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900">Services</span>
          </nav>
          <span className="eyebrow-line">01 // Engineering Capabilities</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            Full-Lifecycle Software &amp;
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
              AI Engineering.
            </span>
          </h1>
          <p className="mt-4 max-w-[660px] text-[1.05rem] text-slate-600">
            We partner with startups and enterprises to design, engineer, test, and scale software
            products—grounded in strict security boundaries and clean code ownership.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[11px] bg-red-600 px-5 text-[0.92rem] font-semibold text-white hover:bg-red-500"
            >
              Scope Your Build →
            </Link>
            <a
              href="#engagement"
              className="inline-flex h-11 items-center rounded-[11px] border border-slate-300 bg-white px-5 text-[0.92rem] font-semibold text-slate-900 hover:bg-slate-50"
            >
              Compare Engagement Models ↓
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <ServicesGrid dbServices={dbServices} />
        </div>
      </section>

      <section id="engagement" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-line">03 // Engagement Comparison</span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
                Predictable Collaboration Models.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-lg bg-red-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-red-500"
            >
              Request Scoping Call →
            </Link>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[720px] text-left text-[0.9rem]">
              <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[0.74rem] uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Dimension</th>
                  <th className="px-5 py-3.5">Milestone Platform Build</th>
                  <th className="px-5 py-3.5">Dedicated Product Squad</th>
                  <th className="px-5 py-3.5">Architecture &amp; Security Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ENGAGEMENT_ROWS.map(([dim, a, b, c]) => (
                  <tr key={dim} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-bold text-slate-950">{dim}</td>
                    <td className="px-5 py-4 text-slate-700">{a}</td>
                    <td className="px-5 py-4 text-slate-700">{b}</td>
                    <td className="px-5 py-4 text-slate-700">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#050205] py-16 text-white">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-6 px-6">
          <div>
            <span className="eyebrow-line eyebrow-line-dark">Proof of Craft</span>
            <h2 className="mt-3 text-[1.9rem] font-extrabold md:text-[2.3rem]">
              See Our Engineering Running Live.
            </h2>
            <p className="mt-2 max-w-[600px] text-slate-400">
              Explore how we apply these architectures inside IndiChat for Organization, IndiChat,
              ServerHeartbeat, and GitSQL.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/indichat-organization"
              className="inline-flex h-11 items-center rounded-[11px] bg-emerald-600 px-5 text-[0.9rem] font-semibold text-white hover:bg-emerald-500"
            >
              Highlight: IndiChat Organization →
            </Link>
            <Link
              href="/products"
              className="inline-flex h-11 items-center rounded-[11px] border border-white/20 bg-white/5 px-5 text-[0.9rem] font-semibold text-white hover:bg-white/10"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
