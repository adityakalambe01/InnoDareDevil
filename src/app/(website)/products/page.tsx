import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ProductsCatalog, type PublicProductCard } from "@/components/sections/products-catalog";
import { listPublishedProducts } from "@/features/public-content/queries";

export const metadata: Metadata = {
  title: "Products Portfolio",
  description:
    "Explore InnoDareDevil's live product suite: IndiChat for Organization (flagship highlight), IndiChat, ServerHeartbeat, and GitSQL.",
};

const SUITE_MODULES = [
  ["01. Channels & Huddles", "Topic rooms + instant audio"],
  ["02. Video Meetings", "Waiting rooms & captions"],
  ["03. Docs & Boards", "Live co-editing & Kanban"],
  ["04. Remote Help", "12-digit consent codes"],
  ["05. Company Safety", "1-click device sign-out"],
  ["06. Future Roadmap", "Native apps & recaps"],
];

const GITSQL_PLANS = [
  ["Developer Free", "$0/mo", "Up to 3", "5 GB", "3 seats · Full SQL editor & schema branching"],
  ["Pro Cloud", "$29/mo", "Up to 15", "100 GB + snapshots", "15 seats · 8-tier RBAC, Wire bridge & TLS"],
  ["Team Scale", "$99/mo", "Up to 50", "500 GB + SQL backups", "50 seats · Custom RBAC, SHA-256 audit chain & webhooks"],
  ["Enterprise Dedicated", "$499/mo", "Up to 250", "2 TB dedicated", "250 seats · TOTP MFA, IP allowlist & custom SLAs"],
];

export default async function ProductsPage() {
  let dbProducts: PublicProductCard[] | undefined;
  try {
    const res = await listPublishedProducts({ limit: 50, sortBy: "sortOrder", order: "asc" });
    if (res.items.length > 0) {
      dbProducts = res.items.map((item) => {
        const cats = (item.categories ?? []) as Array<{ name?: string; slug?: string }>;
        const firstCat = cats[0]?.name ?? "Platform";
        const isInfra = /devops|data|sql|infra/i.test(firstCat) || /heartbeat|sql/i.test(item.name);
        return {
          id: item._id.toString(),
          name: item.name,
          slug: item.slug,
          summary: item.summary,
          categoryTag: isInfra ? "infra" : "comms",
          categoryLabel: firstCat,
          lifecycleStatus: item.lifecycleStatus,
          productUrl: (item as { productUrl?: string }).productUrl,
          sortOrder: item.sortOrder,
          featured: item.featured,
        };
      });
    }
  } catch {
    // Graceful fallback to the 4 default live products when MongoDB is unavailable
  }

  return (
    <main id="top" className="flex-1">
      {/* Lucifer Page Hero */}
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 text-slate-950 dark:bg-[#050205] dark:text-white md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500 dark:text-zinc-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-950 dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-slate-900 dark:text-zinc-200">Products</span>
          </nav>
          <span className="eyebrow-line eyebrow-crimson">01 // Live In-House Platforms</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 dark:text-white md:text-[3.5rem]">
            Products Built &amp;
            <br />
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
              Shipped In-House.
            </span>
          </h1>
          <p className="mt-4 max-w-[680px] text-[1.04rem] leading-relaxed text-slate-600 dark:text-zinc-300">
            Our four live platforms serve as real-world proof of InnoDareDevil&apos;s product
            architecture—spanning E2EE company collaboration, consumer messaging, infrastructure
            telemetry, and GitHub-backed SQL databases.
          </p>
        </div>
      </section>

      {/* Flagship Spotlight Banner */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1260px] px-6">
          <Reveal>
            <div className="rounded-[24px] border border-red-200 bg-gradient-to-br from-[#fff5f5] via-white to-[#fff7ed] p-7 text-slate-950 shadow-[0_18px_45px_-20px_rgba(220,38,38,0.2)] dark:border-red-500/35 dark:bg-[radial-gradient(ellipse_60%_70%_at_90%_20%,rgba(220,38,38,0.22),transparent_65%),linear-gradient(135deg,#0b0408_0%,#15060c_55%,#090306_100%)] dark:text-white dark:shadow-[0_0_45px_rgba(220,38,38,0.16)] md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-red-50 px-3 py-1 font-mono text-[0.7rem] font-semibold text-red-700 dark:border-red-400/35 dark:bg-red-500/15 dark:text-red-300">
                    <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse dark:bg-orange-400" />
                    FLAGSHIP HIGHLIGHT · LIVE ON WEB + ACTIVE ROADMAP
                  </span>
                  <h2 className="mt-4 text-[1.9rem] font-bold text-slate-950 dark:text-white md:text-[2.3rem]">
                    IndiChat for Organization
                  </h2>
                  <p className="mt-3 text-[0.95rem] leading-[1.7] text-slate-600 dark:text-zinc-300">
                    One private app unifying five workplace tools:{" "}
                    <strong className="text-slate-950 dark:text-white">Channels &amp; 1-Click Voice Huddles</strong>,{" "}
                    <strong className="text-slate-950 dark:text-white">Browser Video Meetings &amp; Breakouts</strong>,{" "}
                    <strong className="text-slate-950 dark:text-white">Live Docs, Kanban Boards &amp; Calendars</strong>,{" "}
                    <strong className="text-slate-950 dark:text-white">Consent-First 12-Digit Remote Help</strong>, and{" "}
                    <strong className="text-slate-950 dark:text-white">Strict Work/Personal Isolation</strong>.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/indichat-organization"
                      className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-orange-600 px-5 text-[0.9rem] font-semibold text-white shadow-[0_0_20px_rgba(220,38,38,0.35)] transition hover:from-red-500 hover:to-orange-500"
                    >
                      Explore Organization Guide →
                    </Link>
                    <a
                      href="https://www.indichat.info/organization"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center rounded-[11px] border border-red-200 bg-white px-5 text-[0.9rem] font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-500/30 dark:bg-red-950/30 dark:text-white dark:hover:border-red-400/60 dark:hover:bg-red-950/50"
                    >
                      Visit indichat.info/organization ↗
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-red-200/80 bg-white/80 p-5 dark:border-red-500/25 dark:bg-[#0a0306]/80">
                  <div className="mb-3 font-mono text-[0.72rem] font-semibold text-orange-600 dark:text-orange-300">
                    6 VERIFIED SUITE MODULES
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {SUITE_MODULES.map(([title, sub]) => (
                      <div
                        key={title}
                        className="rounded-lg border border-red-200/70 bg-red-50/40 p-3 transition hover:border-red-400 dark:border-red-500/20 dark:bg-[#14070d]/90 dark:hover:border-red-500/45"
                      >
                        <strong className="block text-[0.86rem] text-slate-950 dark:text-white">{title}</strong>
                        <div className="mt-0.5 text-[0.75rem] text-slate-600 dark:text-zinc-400">{sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filterable Product Catalog */}
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <ProductsCatalog dbProducts={dbProducts} />
        </div>
      </section>

      {/* GitSQL Workspace Plans */}
      <section id="gitsql-pricing" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-line">03 // GitSQL Plans</span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
                GitSQL Transparent Workspace Tiers.
              </h2>
            </div>
            <a
              href="https://git-sql.innodaredevil.com/#pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
            >
              View on GitSQL ↗
            </a>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[680px] text-left text-[0.9rem]">
              <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[0.75rem] uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Plan</th>
                  <th className="px-5 py-3.5">Monthly</th>
                  <th className="px-5 py-3.5">Git-Backed DBs</th>
                  <th className="px-5 py-3.5">GitHub Storage</th>
                  <th className="px-5 py-3.5">Seats &amp; Governance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {GITSQL_PLANS.map(([plan, price, dbs, storage, seats]) => (
                  <tr key={plan} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-bold text-slate-950">{plan}</td>
                    <td className="px-5 py-4 font-mono font-semibold text-red-600">{price}</td>
                    <td className="px-5 py-4 text-slate-700">{dbs}</td>
                    <td className="px-5 py-4 text-slate-700">{storage}</td>
                    <td className="px-5 py-4 text-slate-600">{seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
