"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const CASE_TABS = [
  { id: "org", label: "01 // IndiChat Org" },
  { id: "hb", label: "02 // ServerHeartbeat" },
  { id: "sql", label: "03 // GitSQL" },
  { id: "sample", label: "04 // Sample AI SaaS" },
] as const;

type StackTag = "all" | "frontend" | "backend" | "ai" | "data" | "infra";

const STACK_ITEMS: { tag: Exclude<StackTag, "all">; badge: string; name: string; desc: string }[] = [
  { tag: "frontend", badge: "Frontend", name: "Next.js App Router", desc: "SSR, server actions & route handlers" },
  { tag: "frontend", badge: "Frontend", name: "React & TypeScript", desc: "Strict type-safe component systems" },
  { tag: "frontend", badge: "Frontend", name: "Angular & Vue.js", desc: "Enterprise SPAs & internal portals" },
  { tag: "frontend", badge: "Desktop/Mobile", name: "React Native & Electron", desc: "Cross-platform mobile & desktop apps" },
  { tag: "backend", badge: "Backend", name: "Node.js & Python", desc: "High-throughput APIs & AI pipelines" },
  { tag: "backend", badge: "Backend", name: "Go & WebRTC", desc: "Low-latency real-time & P2P media" },
  { tag: "backend", badge: "Backend", name: "Zod & OpenAPI 3.1", desc: "Strict runtime schema validation" },
  { tag: "backend", badge: "Backend", name: "PostgreSQL Wire v3.0", desc: "Direct :5432 & pooled :6432 engines" },
  { tag: "ai", badge: "AI & Agents", name: "OpenAI / Claude / Gemini", desc: "Copilots, reasoning & structured tools" },
  { tag: "ai", badge: "AI & Agents", name: "RAG & Vector Search", desc: "Cited private knowledge retrieval" },
  { tag: "data", badge: "Databases", name: "MongoDB & Mongoose", desc: "Indexed CMS & document persistence" },
  { tag: "data", badge: "Databases", name: "PostgreSQL & GitSQL", desc: "Relational ledgers & Git-native DB" },
  { tag: "infra", badge: "Infra & QA", name: "Docker & Kubernetes", desc: "Reproducible & air-gapped deployments" },
  { tag: "infra", badge: "Infra & QA", name: "Playwright & Vitest", desc: "Automated E2E & unit verification" },
  { tag: "infra", badge: "Infra & QA", name: "Prometheus & Cloudflare", desc: "Telemetry & programmable DNS" },
  { tag: "data", badge: "Databases", name: "Redis", desc: "Queues, sessions & presence state" },
];

export function WorkCaseFrame() {
  const [active, setActive] = useState<(typeof CASE_TABS)[number]["id"]>("org");

  return (
    <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm dark:border-red-500/20 dark:bg-[#0b0408]">
      <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2 dark:border-white/10 dark:bg-[#050205]" role="tablist" aria-label="Architecture Blueprints">
        {CASE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-xl px-4 py-2 font-mono text-[0.78rem] font-semibold transition",
              active === t.id
                ? "bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-[0_0_14px_rgba(220,38,38,0.35)]"
                : "text-slate-600 hover:bg-red-50 hover:text-red-700 dark:text-zinc-300 dark:hover:bg-red-500/10 dark:hover:text-white"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {active === "org" && (
          <motion.div
            key="org"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-2"
          >
            <div className="p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-300/80 bg-red-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse dark:bg-orange-400" />
                LIVE PRODUCT · FLAGSHIP
              </span>
              <h3 className="mt-4 text-[1.5rem] font-bold text-slate-950 dark:text-white">
                Unifying 5 Organization Tools in One E2EE Hub
              </h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-slate-600 dark:text-zinc-400">
                Conserves team velocity and privacy by merging Channels &amp; Huddles, Browser Video
                Meetings, Shared Docs &amp; Kanban Boards, and Consent-First 12-Digit Screen Help
                inside one workspace isolated from personal chats.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="/indichat-organization"
                  className="inline-flex h-9 items-center rounded-lg bg-gradient-to-r from-red-600 to-orange-600 px-4 text-[0.84rem] font-semibold text-white shadow-[0_0_16px_rgba(220,38,38,0.3)] transition hover:from-red-500 hover:to-orange-500"
                >
                  Inspect Suite Page →
                </Link>
                <a
                  href="https://www.indichat.info/organization"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-lg border border-red-200 bg-white px-4 text-[0.84rem] font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-500/25 dark:bg-[#12060a] dark:text-zinc-100 dark:hover:border-red-500/50 dark:hover:bg-red-950/40"
                >
                  Live URL ↗
                </a>
              </div>
            </div>
            <div className="bg-[#0b0408] p-8 text-zinc-200">
              <div className="eyebrow-line eyebrow-crimson-dark">TOPOLOGY NOTES</div>
              <div className="mt-4 grid gap-3 rounded-xl border border-red-500/20 bg-[#14070d]/90 p-4 font-mono text-[0.8rem]">
                <div><strong className="text-orange-300">Meetings:</strong> Browser guest link → Host Waiting Room → Admit</div>
                <div><strong className="text-orange-300">IT Help:</strong> 12-digit code → Explicit Approve → 1-tap exit</div>
                <div><strong className="text-orange-300">Rollout:</strong> Web Live · Desktop/Mobile in dev · Recaps upcoming</div>
              </div>
            </div>
          </motion.div>
        )}

        {active === "hb" && (
          <motion.div
            key="hb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-2"
          >
            <div className="p-8">
              <span className="inline-block rounded-full bg-red-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-red-700">
                LIVE PRODUCT · OBSERVABILITY
              </span>
              <h3 className="mt-4 text-[1.5rem] font-bold text-slate-950 dark:text-white">
                Self-Hosted Uptime, DNS Zones &amp; Cron Watchdogs
              </h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-slate-600 dark:text-slate-400">
                Combines HTTP(S)/TCP/SSL phase timing, nested /health JSON dependency parsing,
                multi-resolver DNS propagation &amp; Cloudflare/DO/Porkbun zone control,
                /hb/&lt;token&gt; cron watchdogs, Docker probes, and signed HMAC auto-remediation.
              </p>
              <a
                href="https://server-heartbeat.innodaredevil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
              >
                Open ServerHeartbeat ↗
              </a>
            </div>
            <div className="bg-[#0b0408] p-8 text-zinc-200">
              <div className="eyebrow-line eyebrow-crimson-dark">TOPOLOGY NOTES</div>
              <div className="mt-4 grid gap-3 rounded-xl border border-red-500/20 bg-[#14070d]/90 p-4 font-mono text-[0.8rem]">
                <div><strong className="text-orange-300">Probes:</strong> HTTP · TCP · SSL · /health JSON dependency checks</div>
                <div><strong className="text-orange-300">Config:</strong> Declarative heartbeat.yaml + Prometheus /metrics</div>
                <div><strong className="text-orange-300">Mobile:</strong> Self-hosted APK / IPA OTA release distribution</div>
              </div>
            </div>
          </motion.div>
        )}

        {active === "sql" && (
          <motion.div
            key="sql"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-2"
          >
            <div className="p-8">
              <span className="inline-block rounded-full border border-red-300/80 bg-red-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300">
                LIVE PRODUCT · DATA INFRA
              </span>
              <h3 className="mt-4 text-[1.5rem] font-bold text-slate-950 dark:text-white">
                PostgreSQL-Compatible Databases in GitHub
              </h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-slate-600 dark:text-slate-400">
                Stores schemas, partitioned JSON table pages, and B-tree indexes inside
                repositories customers own—exposing Wire Protocol v3.0 (:5432/:6432) for psql,
                Prisma, and Drizzle with branch PR schema diffs and zero external AI dependencies.
              </p>
              <a
                href="https://git-sql.innodaredevil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
              >
                Open GitSQL ↗
              </a>
            </div>
            <div className="bg-[#0b0408] p-8 text-zinc-200">
              <div className="eyebrow-line eyebrow-crimson-dark">TOPOLOGY NOTES</div>
              <div className="mt-4 grid gap-3 rounded-xl border border-red-500/20 bg-[#14070d]/90 p-4 font-mono text-[0.8rem]">
                <div><strong className="text-orange-300">Security:</strong> 8-tier RBAC + SHA-256 tamper-evident audit chain</div>
                <div><strong className="text-orange-300">Branching:</strong> Three-way schema PR conflict detection</div>
                <div><strong className="text-orange-300">Deploy:</strong> Managed, Docker/K8s, or Air-Gapped On-Premise</div>
              </div>
            </div>
          </motion.div>
        )}

        {active === "sample" && (
          <motion.div
            key="sample"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-2"
          >
            <div className="p-8">
              <span className="inline-block rounded-full bg-amber-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-amber-700">
                SAMPLE BLUEPRINT
              </span>
              <h3 className="mt-4 text-[1.5rem] font-bold text-slate-950 dark:text-white">
                Multi-Tenant B2B AI &amp; SaaS Reference Architecture
              </h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-slate-600 dark:text-slate-400">
                <em>Explicitly labeled sample architecture:</em> shows how we combine Next.js App
                Router, MongoDB/Mongoose, server-enforced RBAC, citation-backed RAG retrieval, and
                Playwright E2E regression for custom client SaaS builds.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex h-9 items-center rounded-lg bg-red-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-red-500"
              >
                Scope a Similar Build →
              </Link>
            </div>
            <div className="bg-[#090d16] p-8 text-slate-200">
              <div className="font-mono text-[0.74rem] font-bold uppercase tracking-wider text-amber-400">
                SAMPLE REFERENCE STACK
              </div>
              <div className="mt-4 grid gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 font-mono text-[0.8rem]">
                <div><strong className="text-amber-300">API Layer:</strong> Zod trust boundaries + persistent throttling</div>
                <div><strong className="text-amber-300">Auth:</strong> HTTP-only Strict cookies + origin CSRF protection</div>
                <div><strong className="text-amber-300">Publishing:</strong> MongoDB CMS with draft/publish workflow</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProductionStackGrid() {
  const [filter, setFilter] = useState<StackTag>("all");

  const visible = STACK_ITEMS.filter((s) => filter === "all" || s.tag === filter);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow-line">03 // Production Stack</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white md:text-[2.4rem]">
            Tools Selected for Longevity.
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-red-500/20 dark:bg-[#0b0408]"
          role="tablist"
          aria-label="Filter Technology Stack"
        >
          {[
            ["all", "All"],
            ["frontend", "Frontend"],
            ["backend", "Backend"],
            ["ai", "AI & RAG"],
            ["data", "Databases"],
            ["infra", "Infra & QA"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id as StackTag)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[0.82rem] font-semibold transition",
                filter === id
                  ? "bg-slate-950 text-white dark:bg-red-600 dark:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <motion.div
            key={item.name}
            layout
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[16px] border border-slate-200 bg-white p-5 shadow-xs dark:border-red-500/20 dark:bg-[#0b0408]"
          >
            <span
              className={cn(
                "inline-block rounded-full px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold",
                item.tag === "data"
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : item.tag === "infra"
                  ? "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300"
                  : "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300"
              )}
            >
              {item.badge}
            </span>
            <h3 className="mt-3 text-[1.02rem] font-bold text-slate-950 dark:text-white">{item.name}</h3>
            <p className="mt-1 text-[0.84rem] text-slate-600 dark:text-slate-400">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
