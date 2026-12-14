"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function HeroStageWindow() {
  const [tab, setTab] = useState<"services" | "proof">("services");

  return (
    <div className="overflow-hidden rounded-[22px] border border-red-500/25 bg-[#0b101b] text-slate-200 shadow-[0_28px_70px_-15px_rgba(9,13,22,0.55)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0f1524] px-5 py-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Studio Blueprint Switcher">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "services"}
            onClick={() => setTab("services")}
            className={cn(
              "rounded-lg px-3 py-1.5 font-mono text-[0.72rem] font-semibold transition",
              tab === "services"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
          >
            Client Architecture
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "proof"}
            onClick={() => setTab("proof")}
            className={cn(
              "rounded-lg px-3 py-1.5 font-mono text-[0.72rem] font-semibold transition",
              tab === "proof"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
          >
            Live Proof (4)
          </button>
        </div>
      </div>

      <div className="p-5">
        <AnimatePresence mode="wait">
          {tab === "services" ? (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-[0.72rem] text-red-300">
                  PRODUCTION STACK TOPOLOGY
                </span>
                <span className="rounded-full border border-red-400/35 bg-red-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-red-200">
                  Full IP Transfer
                </span>
              </div>

              <div className="grid gap-2.5">
                <Link
                  href="/services#product-engineering"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-indigo-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      01 · Experience &amp; Client Layer
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      Next.js 16 · React · TypeScript · React Native · Electron
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-indigo-200">
                    UI / SSR
                  </span>
                </Link>

                <Link
                  href="/services#saas"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-emerald-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      02 · Trust Boundary &amp; Auth Core
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      Zod Schemas · 8-Tier RBAC · HTTP-Only Strict · CSRF
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                    HARDENED
                  </span>
                </Link>

                <Link
                  href="/services#ai"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-sky-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      03 · Intelligence &amp; Data Engines
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      RAG Citations · OpenAI / Claude / Gemini · MongoDB / SQL
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-sky-300">
                    AI + DATA
                  </span>
                </Link>

                <Link
                  href="/services#cloud"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-emerald-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      04 · Observability &amp; QA Gates
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      Docker/K8s · Playwright E2E · Prometheus · Cron Watchdogs
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                    VERIFIED
                  </span>
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="proof"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-[0.72rem] text-emerald-400">
                  IN-HOUSE SHIPPED PLATFORMS
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  4 Live URLs
                </span>
              </div>

              <div className="grid gap-2.5">
                <Link
                  href="/indichat-organization"
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/15 to-[#0a0f18] px-4 py-3 transition hover:border-emerald-400/70"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-emerald-300">
                      IndiChat for Organization →
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-300">
                      5-in-1 E2EE Team App · Channels, Video, Docs &amp; 12-Digit Help
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                    HIGHLIGHT
                  </span>
                </Link>

                <Link
                  href="/products#indichat"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-sky-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      IndiChat Messaging →
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      v1.0 Liquid Glass E2EE · WebRTC Calls · Moments · ₹ Pay
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-sky-300">
                    6+ OS
                  </span>
                </Link>

                <Link
                  href="/products#server-heartbeat"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-sky-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      ServerHeartbeat →
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      Self-Hosted HTTP/TCP/SSL Probes · DNS Zones · Cron Hub
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-sky-300">
                    TELEMETRY
                  </span>
                </Link>

                <Link
                  href="/products#git-sql"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-emerald-400/50 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="text-[0.88rem] font-bold text-white">
                      GitSQL →
                    </div>
                    <div className="mt-0.5 text-[0.72rem] text-slate-400">
                      GitHub-Backed SQL · Wire :5432/:6432 · PR Schema Diffs
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                    WIRE v3.0
                  </span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const ORG_TABS = [
  { id: "channels", label: "Channels" },
  { id: "meetings", label: "Meetings" },
  { id: "docs", label: "Docs & Kanban" },
  { id: "help", label: "12-Digit Help" },
] as const;

export function OrgSimulatorWindow() {
  const [tab, setTab] = useState<(typeof ORG_TABS)[number]["id"]>("channels");

  return (
    <div className="overflow-hidden rounded-[20px] border border-emerald-400/35 bg-[#0a0f1a] text-slate-200 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0e1523] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="IndiChat Organization Interactive Modules">
          {ORG_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-lg px-2.5 py-1.5 font-mono text-[0.7rem] font-semibold transition",
                tab === t.id
                  ? "bg-emerald-600 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[290px] p-5">
        <AnimatePresence mode="wait">
          {tab === "channels" && (
            <motion.div
              key="channels"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="grid gap-3 sm:grid-cols-[130px_1fr]"
            >
              <div className="border-white/10 pr-3 text-[0.78rem] sm:border-r">
                <div className="mb-2 font-mono text-[0.68rem] text-slate-400">WORK ROOMS</div>
                <div className="rounded-md bg-emerald-500/15 px-2.5 py-1.5 font-semibold text-emerald-300">
                  # product-launch
                </div>
                <div className="px-2.5 py-1.5 text-slate-400"># design-review</div>
                <div className="px-2.5 py-1.5 text-slate-400"># customer-care</div>
                <div className="mt-3 rounded-md border border-dashed border-white/15 px-2.5 py-1.5 text-[0.7rem] text-slate-400">
                  Personal Split 🔒
                </div>
              </div>
              <div className="grid gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[0.9rem] text-white">#product-launch</strong>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                    ● Huddle Live (4)
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[0.83rem]">
                  <strong className="text-emerald-300">Design Lead:</strong> Uploaded Q4 rollout
                  specs and pinned checklist. <span className="text-slate-400">· 3 replies</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[0.83rem]">
                  <strong className="text-sky-300">Platform Eng:</strong> Waiting rooms &amp;
                  captions verified. Dropping into the channel audio huddle now.
                </div>
              </div>
            </motion.div>
          )}

          {tab === "meetings" && (
            <motion.div
              key="meetings"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <strong className="text-[0.92rem] text-white">Architecture Sync · HD Video</strong>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-300">
                  Waiting Room: 1 Guest [Admit]
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-center">
                  <div className="font-bold text-white">Main Video Stage</div>
                  <div className="mt-1 text-[0.72rem] text-slate-400">
                    Browser join · Zero client download
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-center">
                  <div className="font-bold text-white">Breakout Rooms (2)</div>
                  <div className="mt-1 text-[0.72rem] text-slate-400">
                    Frontend · Security QA
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded-lg bg-emerald-500/10 px-3.5 py-2.5 text-[0.8rem] text-slate-200">
                <strong>Live Captions:</strong> &ldquo;Admitting client guest from Waiting Room —
                screen share ready.&rdquo;
              </div>
            </motion.div>
          )}

          {tab === "docs" && (
            <motion.div
              key="docs"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <strong className="text-[0.92rem] text-white">
                  Q4 Launch Notes · Co-Editing Live
                </strong>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-sky-300">
                  Calendar Synced
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-[0.78rem]">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <strong className="text-amber-400">TO DO</strong>
                  <div className="mt-2 text-slate-300">• Partner checklists</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <strong className="text-sky-400">IN PROGRESS</strong>
                  <div className="mt-2 text-slate-300">• Native desktop wave</div>
                </div>
                <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-3">
                  <strong className="text-emerald-300">DONE ✓</strong>
                  <div className="mt-2 text-emerald-300">• Web workspace live</div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === "help" && (
            <motion.div
              key="help"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="py-4 text-center"
            >
              <div className="font-mono text-[0.72rem] text-slate-400">
                ONE-TIME CONSENT CODE
              </div>
              <div className="mt-2.5 font-mono text-[1.6rem] font-bold tracking-[0.08em] text-emerald-400">
                482 · 910 · 734 · 205
              </div>
              <p className="mx-auto mt-2.5 max-w-[400px] text-[0.84rem] text-slate-300">
                IT can never view a screen silently. Requires explicit Approve click &amp; ends in
                1 tap.
              </p>
              <div className="mt-4 inline-flex gap-2.5">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[0.72rem] font-semibold text-emerald-300">
                  Approve ✓
                </span>
                <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-[0.72rem] font-semibold text-white">
                  End Session
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const TECH_CATEGORIES = [
  {
    id: "frontend",
    label: "Front-End",
    items: [
      { name: "Next.js 16", tag: "SSR / RSC" },
      { name: "React 19", tag: "UI CORE" },
      { name: "Angular", tag: "ENTERPRISE" },
      { name: "TypeScript", tag: "STRICT" },
      { name: "Vue.js / Nuxt", tag: "WEB" },
      { name: "Svelte", tag: "FAST UI" },
      { name: "Tailwind CSS", tag: "DESIGN SYS" },
      { name: "HTML5 / CSS3", tag: "STANDARDS" },
    ],
  },
  {
    id: "backend",
    label: "Back-End",
    items: [
      { name: "Node.js", tag: "RUNTIME" },
      { name: "Python / FastAPI", tag: "AI / API" },
      { name: "Go", tag: "SYSTEMS" },
      { name: "NestJS / Express", tag: "SERVICES" },
      { name: "Java / Spring Boot", tag: "ENTERPRISE" },
      { name: "GraphQL / REST", tag: "TYPED API" },
      { name: "WebSockets / RTC", tag: "REAL-TIME" },
      { name: "Zod / OpenAPI", tag: "CONTRACTS" },
    ],
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    items: [
      { name: "OpenAI APIs", tag: "GPT / REASON" },
      { name: "Anthropic Claude", tag: "AGENTS" },
      { name: "Google Gemini", tag: "MULTIMODAL" },
      { name: "LangChain", tag: "PIPELINES" },
      { name: "LlamaIndex", tag: "RAG INDEX" },
      { name: "AWS Bedrock", tag: "MANAGED" },
      { name: "Pinecone / pgvector", tag: "VECTORS" },
      { name: "PyTorch / HuggingFace", tag: "ML MODELS" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile & Desktop",
    items: [
      { name: "React Native", tag: "iOS / ANDROID" },
      { name: "Flutter", tag: "CROSS-OS" },
      { name: "Electron", tag: "DESKTOP" },
      { name: "PWA", tag: "OFFLINE WEB" },
      { name: "Swift / iOS", tag: "NATIVE" },
      { name: "Kotlin / Android", tag: "NATIVE" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    items: [
      { name: "PostgreSQL", tag: "RELATIONAL" },
      { name: "MongoDB", tag: "DOCUMENT" },
      { name: "GitSQL Wire", tag: "IN-HOUSE" },
      { name: "Redis", tag: "CACHE / PUBSUB" },
      { name: "Supabase", tag: "PG PLATFORM" },
      { name: "DynamoDB", tag: "SERVERLESS" },
      { name: "Elasticsearch", tag: "SEARCH" },
      { name: "MySQL", tag: "SQL" },
    ],
  },
  {
    id: "qa",
    label: "Testing & QA",
    items: [
      { name: "Playwright", tag: "E2E GATES" },
      { name: "Cypress", tag: "WEB QA" },
      { name: "Jest / Vitest", tag: "UNIT / INT" },
      { name: "Appium", tag: "MOBILE QA" },
      { name: "JMeter / k6", tag: "LOAD TEST" },
      { name: "OWASP ZAP", tag: "SECURITY" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", tag: "CLOUD" },
      { name: "Google Cloud", tag: "GCP" },
      { name: "Microsoft Azure", tag: "ENTERPRISE" },
      { name: "Docker & K8s", tag: "CONTAINERS" },
      { name: "Terraform", tag: "IAC" },
      { name: "Cloudflare", tag: "EDGE / DNS" },
      { name: "GitHub Actions", tag: "CI / CD" },
      { name: "ServerHeartbeat", tag: "PROBES" },
    ],
  },
] as const;

export function TechStackTabs() {
  const [activeId, setActiveId] = useState<(typeof TECH_CATEGORIES)[number]["id"]>("frontend");
  const current = TECH_CATEGORIES.find((c) => c.id === activeId) ?? TECH_CATEGORIES[0];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Technology Categories">
        {TECH_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(cat.id)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[0.78rem] font-semibold transition",
                isActive
                  ? "border-red-600 bg-slate-950 text-white shadow-[0_8px_20px_-6px_rgba(239,68,68,0.35)] dark:border-red-500 dark:bg-red-600"
                  : "border-slate-300 bg-white text-slate-600 hover:border-slate-900 hover:text-slate-950 dark:border-white/15 dark:bg-[#0d111a] dark:text-slate-300 dark:hover:border-white/40 dark:hover:text-white"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {current.items.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-xs dark:border-white/10 dark:bg-[#0d111a] dark:hover:border-indigo-400/60"
            >
              <span className="text-[0.9rem] font-semibold text-slate-950 dark:text-white">{item.name}</span>
              <span className="font-mono text-[0.68rem] font-semibold text-slate-500 dark:text-slate-400">
                {item.tag}
              </span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
