"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PublicProductCard {
  id: string;
  name: string;
  slug: string;
  summary: string;
  categoryTag: "comms" | "infra";
  categoryLabel: string;
  lifecycleStatus: string;
  productUrl?: string;
  sortOrder: number;
  featured?: boolean;
}

const DEFAULT_PRODUCTS: PublicProductCard[] = [
  {
    id: "indichat-organization",
    name: "IndiChat for Organization",
    slug: "indichat-organization",
    summary:
      "5-in-1 private team workspace consolidating Channels & Huddles, Browser Video Meetings, Shared Docs & Kanban Boards, and Consent-First 12-Digit Screen Help.",
    categoryTag: "comms",
    categoryLabel: "Messaging & Teams",
    lifecycleStatus: "live",
    productUrl: "https://www.indichat.info/organization",
    sortOrder: 1,
    featured: true,
  },
  {
    id: "indichat",
    name: "IndiChat",
    slug: "indichat",
    summary:
      "Private real-time messaging & calling with Liquid Glass UI, Sent/Delivered/Read ticks, P2P WebRTC HD calls, 24h Moments, Circles, IndiChat ₹ Pay, biometric passkeys, and 60-digit safety checks across 6+ OS.",
    categoryTag: "comms",
    categoryLabel: "Messaging & Teams",
    lifecycleStatus: "live",
    productUrl: "https://www.indichat.info/",
    sortOrder: 2,
  },
  {
    id: "server-heartbeat",
    name: "ServerHeartbeat",
    slug: "server-heartbeat",
    summary:
      "Self-hosted monitoring, DNS & cron hub: HTTP(S)/TCP/SSL & JSON /health probes, multi-resolver DNS propagation & Cloudflare/DO/Porkbun zone control, Dead-Man's Switch /hb/<token>, Docker metrics, HMAC auto-remediation, and mobile OTA.",
    categoryTag: "infra",
    categoryLabel: "DevOps & Databases",
    lifecycleStatus: "live",
    productUrl: "https://server-heartbeat.innodaredevil.com/",
    sortOrder: 3,
  },
  {
    id: "git-sql",
    name: "GitSQL",
    slug: "git-sql",
    summary:
      "Relational SQL databases stored inside your own GitHub repositories—PostgreSQL Wire v3.0 (:5432/:6432), full SQL (JOIN/CTE/MERGE) with 0 external AI dependencies, branch PR diffs, 8-tier RBAC, SHA-256 audit chain, and official Node/Python/Go SDKs.",
    categoryTag: "infra",
    categoryLabel: "DevOps & Databases",
    lifecycleStatus: "live",
    productUrl: "https://git-sql.innodaredevil.com/",
    sortOrder: 4,
  },
];

type CategoryFilter = "all" | "comms" | "infra";
type SortOption = "order" | "name-asc" | "name-desc";

export function ProductsCatalog({ dbProducts }: { dbProducts?: PublicProductCard[] }) {
  const source = dbProducts && dbProducts.length > 0 ? dbProducts : DEFAULT_PRODUCTS;

  const [category, setCategory] = useState<CategoryFilter>("all");
  const [lifecycle, setLifecycle] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("order");
  const [query, setQuery] = useState("");

  const lifecycles = useMemo(() => {
    const set = new Set(source.map((p) => p.lifecycleStatus));
    return ["all", ...Array.from(set)];
  }, [source]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = source.filter((p) => {
      if (category !== "all" && p.categoryTag !== category) return false;
      if (lifecycle !== "all" && p.lifecycleStatus !== lifecycle) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.summary.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      return a.sortOrder - b.sortOrder;
    });
  }, [source, category, lifecycle, sort, query]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow-line text-emerald-600 dark:text-emerald-400">02 // Product Directory</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white md:text-[2.5rem]">
            All Live &amp; Cataloged Products.
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-red-500/20 dark:bg-[#0b0408]"
          role="tablist"
          aria-label="Filter Products"
        >
          {[
            ["all", `All Products (${source.length})`],
            ["comms", "Messaging & Teams"],
            ["infra", "DevOps & Databases"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCategory(id as CategoryFilter)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[0.84rem] font-semibold transition",
                category === id
                  ? "bg-slate-950 text-white dark:bg-red-600 dark:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Search, Lifecycle Filter, and Sort Toolbar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-red-500/20 dark:bg-[#0b0408] sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products by name or capability..."
            aria-label="Search products"
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3.5 text-[0.9rem] text-slate-900 focus:border-red-500 focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#050205] dark:text-white dark:focus:bg-[#050205]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={lifecycle}
            onChange={(e) => setLifecycle(e.target.value)}
            aria-label="Filter by lifecycle status"
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-[0.85rem] font-medium text-slate-800 focus:border-red-500 focus:outline-none dark:border-white/15 dark:bg-[#050205] dark:text-slate-100"
          >
            {lifecycles.map((lc) => (
              <option key={lc} value={lc}>
                {lc === "all" ? "All Lifecycles" : `Status: ${lc}`}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            aria-label="Sort products"
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-[0.85rem] font-medium text-slate-800 focus:border-red-500 focus:outline-none dark:border-white/15 dark:bg-[#050205] dark:text-slate-100"
          >
            <option value="order">Sort: Featured Order</option>
            <option value="name-asc">Sort: Name (A–Z)</option>
            <option value="name-desc">Sort: Name (Z–A)</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-red-500/20 dark:bg-[#0b0408]">
          <p className="font-semibold text-slate-900 dark:text-white">No products match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setLifecycle("all");
              setQuery("");
            }}
            className="mt-3 text-sm font-semibold text-red-600 hover:underline dark:text-red-400"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {filtered.map((p) => (
            <motion.article
              key={p.id}
              id={p.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="lucifer-panel flex flex-col justify-between rounded-[20px] border border-red-200 bg-white p-7 shadow-xs dark:border-red-500/20 dark:bg-[#0b0408]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.7rem] font-bold uppercase",
                      p.lifecycleStatus === "live"
                        ? "border-red-300/80 bg-red-50 text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300"
                        : "border-orange-300/80 bg-orange-50 text-orange-700 dark:border-orange-500/35 dark:bg-orange-500/15 dark:text-orange-300"
                    )}
                  >
                    {p.lifecycleStatus === "live" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse dark:bg-orange-400" />
                    )}
                    {p.featured ? "FLAGSHIP · " : ""}
                    {p.lifecycleStatus}
                  </span>
                  <span className="font-mono text-[0.72rem] text-slate-500 dark:text-zinc-400">{p.categoryLabel}</span>
                </div>
                <h3 className="mt-4 text-[1.4rem] font-bold text-slate-950 dark:text-white">{p.name}</h3>
                <p className="mt-2.5 text-[0.93rem] text-slate-600 dark:text-zinc-400">{p.summary}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href={
                    p.slug === "indichat-organization"
                      ? "/indichat-organization"
                      : dbProducts && dbProducts.length > 0
                      ? `/products/${p.slug}`
                      : `/products#${p.slug}`
                  }
                  className={cn(
                    "inline-flex h-9 items-center rounded-lg px-4 text-[0.84rem] font-semibold text-white transition",
                    p.featured
                      ? "bg-gradient-to-r from-red-600 to-orange-600 shadow-[0_0_16px_rgba(220,38,38,0.3)] hover:from-red-500 hover:to-orange-500"
                      : "bg-red-600 hover:bg-red-500"
                  )}
                >
                  {p.slug === "indichat-organization" ? "Inspect Flagship Page →" : "Product Details →"}
                </Link>
                {p.lifecycleStatus === "live" && p.productUrl && (
                  <a
                    href={p.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center rounded-lg border border-red-200 bg-white px-4 text-[0.84rem] font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-500/25 dark:bg-[#12060a] dark:text-zinc-100 dark:hover:border-red-500/50 dark:hover:bg-red-950/40"
                  >
                    Launch Live App ↗
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
