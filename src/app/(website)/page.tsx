import type { Metadata } from "next";
import Link from "next/link";
import { Cloud, Code2, Cpu, LayoutGrid, ShieldCheck, Users } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { HeroStageWindow, OrgSimulatorWindow, TechStackTabs } from "@/components/sections/home-interactive";
import { ContactScopingForm } from "@/components/sections/contact-scoping-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { getHomeContent } from "@/features/public-content/queries";

export const metadata: Metadata = {
  title: "InnoDareDevil | Fearless Software, AI Engineering & Flagship Platforms",
  description:
    "InnoDareDevil — Innovative, Challenge-Ready, Fearless Engineering. Custom software, AI systems, SaaS, and cloud platforms proven by IndiChat for Organization, IndiChat, ServerHeartbeat, and GitSQL.",
};

const MARQUEE_ITEMS = [
  { label: "IndiChat Organization", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
  { label: "IndiChat E2EE", dot: "bg-sky-400 shadow-[0_0_8px_#38bdf8]" },
  { label: "ServerHeartbeat", dot: "bg-sky-400 shadow-[0_0_8px_#38bdf8]" },
  { label: "GitSQL Wire v3.0", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
  { label: "Next.js 16 + React", dot: "bg-red-500 shadow-[0_0_8px_#ef4444]" },
  { label: "TypeScript Strict", dot: "bg-red-500 shadow-[0_0_8px_#ef4444]" },
  { label: "OpenAI · Claude · Gemini", dot: "bg-indigo-400 shadow-[0_0_8px_#818cf8]" },
  { label: "MongoDB · PostgreSQL", dot: "bg-red-500 shadow-[0_0_8px_#ef4444]" },
  { label: "Docker · Kubernetes", dot: "bg-amber-400 shadow-[0_0_8px_#fbbf24]" },
  { label: "WebRTC P2P · E2EE", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
  { label: "Playwright E2E + OWASP", dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]" },
];

const INDUSTRIES_LIST = [
  { name: "Artificial Intelligence", tag: "RAG / AGENTS", href: "/services#ai" },
  { name: "B2B SaaS", tag: "MULTI-TENANT", href: "/services#saas" },
  { name: "FinTech & Lending", tag: "LEDGER", href: "/industries" },
  { name: "Enterprise Comms", tag: "E2EE / RTC", href: "/services#realtime" },
  { name: "Healthcare & MedTech", tag: "COMPLIANCE", href: "/industries" },
  { name: "E-Commerce & Retail", tag: "HIGH SCALE", href: "/industries" },
  { name: "EdTech & AI LMS", tag: "ADAPTIVE", href: "/industries" },
  { name: "Cloud FinOps", tag: "TELEMETRY", href: "/services#cloud" },
  { name: "Insurance Tech", tag: "WORKFLOW", href: "/industries" },
  { name: "LegalTech & Docs", tag: "E-SIGN", href: "/industries" },
  { name: "PropTech & Real Estate", tag: "CRM OPS", href: "/industries" },
  { name: "DevTools & Databases", tag: "WIRE / CLI", href: "/products#git-sql" },
  { name: "Logistics & Supply", tag: "TRACKING", href: "/industries" },
  { name: "Media & Streaming", tag: "LOW LATENCY", href: "/services#realtime" },
  { name: "Cybersecurity", tag: "ZERO TRUST", href: "/services#cloud" },
  { name: "Manufacturing", tag: "IOT / ERP", href: "/industries" },
];

const DEFAULT_FAQS = [
  {
    q: "What does InnoDareDevil specialize in?",
    a: "We engineer custom web & mobile products, multi-tenant SaaS platforms, citation-backed Applied AI/RAG systems, real-time WebRTC/E2EE apps, and Cloud/DevOps infrastructure—proven by our 4 live in-house platforms.",
  },
  {
    q: "What engagement models do you offer?",
    a: "You can engage us for a Dedicated Engineering Squad (embedded in your sprints), Fixed-Scope MVP/Product Delivery, or an Architecture & AI Acceleration Sprint.",
  },
  {
    q: "How quickly can a dedicated squad start?",
    a: "Once technical scoping is aligned, we allocate senior builders and start repository setup within 48 hours.",
  },
  {
    q: "Do you sign an NDA, and who owns the source code & IP?",
    a: "Yes—we sign a mutual NDA from day one, and you retain 100% ownership of all source code, database schemas, cloud accounts, and intellectual property.",
  },
  {
    q: "How do you guarantee code quality and security?",
    a: "Every build uses strict TypeScript, Zod schema validation at API boundaries, RBAC & CSRF protections, peer code reviews, and automated Playwright E2E regression gates.",
  },
  {
    q: "Can we adopt IndiChat for Organization for our company?",
    a: "Yes! IndiChat for Organization is live on the web with channels, huddles, browser video meetings, live docs/Kanban, and consent-first 12-digit IT help. Visit our IndiChat Org spotlight page or contact us for team rollout.",
  },
];

export default async function HomePage() {
  let dbServices: Array<{ id: string; title: string; slug: string; summary: string; sortOrder: number }> = [];
  let dbProducts: Array<{ id: string; name: string; slug: string; summary: string; lifecycleStatus: string }> = [];
  let dbProjects: Array<{ id: string; title: string; slug: string; summary: string; isSample: boolean }> = [];
  let dbPosts: Array<{ id: string; title: string; slug: string; excerpt: string; tag: string }> = [];
  let dbTestimonials: Array<{ id: string; quote: string; authorName: string; authorRole?: string; companyName?: string }> = [];
  let dbFaqs: Array<{ q: string; a: string }> = [];

  try {
    const home = await getHomeContent();
    dbServices = home.services.map((s) => ({
      id: s._id.toString(),
      title: s.title,
      slug: s.slug,
      summary: s.summary,
      sortOrder: s.sortOrder,
    }));
    dbProducts = home.products.map((p) => ({
      id: p._id.toString(),
      name: p.name,
      slug: p.slug,
      summary: p.summary,
      lifecycleStatus: p.lifecycleStatus,
    }));
    dbProjects = home.projects.map((p) => ({
      id: p._id.toString(),
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      isSample: Boolean(p.isSample),
    }));
    dbPosts = home.posts.map((p) => ({
      id: p._id.toString(),
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      tag: Array.isArray(p.tags) && p.tags[0] ? String(p.tags[0]).toUpperCase() : "INSIGHT",
    }));
    dbTestimonials = home.testimonials.map((t) => ({
      id: t._id.toString(),
      quote: t.quote,
      authorName: t.authorName,
      authorRole: t.authorRole ?? undefined,
      companyName: t.companyName ?? undefined,
    }));
    dbFaqs = home.faqs.map((f) => ({
      q: f.question,
      a: f.answer,
    }));
  } catch {
    // Graceful fallback to preview cards when MongoDB is unavailable
  }

  return (
    <main id="top" className="flex-1">
      {/* SECTION 00: FEARLESS HERO (INNO · DARE · DEVIL) */}
      <section className="devil-home-hero py-16 text-slate-950 dark:text-white md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
            <Reveal>
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 font-mono text-[0.72rem] font-bold tracking-[0.04em] text-red-700 dark:border-red-400/40 dark:bg-red-500/15 dark:text-red-300">
                  INNO · DARE · DEVIL // FEARLESS ENGINEERING
                </span>
                <Link
                  href="/indichat-organization"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[0.72rem] font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse dark:bg-emerald-400" />
                  Flagship: IndiChat Organization →
                </Link>
              </div>

              <h1 className="text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-[3.35rem] lg:text-[3.95rem]">
                Engineering
                <br />
                Software &amp; AI
                <br />
                <span className="bg-gradient-to-r from-red-600 via-indigo-600 to-amber-500 bg-clip-text text-transparent dark:from-white dark:via-red-300 dark:to-amber-400">
                  Without Fear.
                </span>
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[1.15rem] font-bold text-slate-800 dark:text-slate-200 sm:text-[1.35rem]">
                <span>We build</span>
                <span className="hero-rotator">
                  <span className="hero-rotator-track">
                    <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
                      Applied AI &amp; RAG Systems
                    </span>
                    <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
                      Multi-Tenant SaaS Platforms
                    </span>
                    <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
                      Real-Time E2EE Workspaces
                    </span>
                    <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
                      Cloud &amp; DevOps Telemetry
                    </span>
                    <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
                      Custom Product MVPs
                    </span>
                  </span>
                </span>
              </div>

              <p className="mt-4 max-w-[560px] text-[1.02rem] leading-[1.68] text-slate-600 dark:text-slate-400">
                Innovative by craft, ready for any technical challenge, and fearless in execution.
                We partner with ambitious founders and enterprises to ship production systems—backed
                by 4 live platforms we operate ourselves.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#inquiry"
                  className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-red-700 px-5 text-[0.92rem] font-semibold text-white shadow-[0_10px_28px_-6px_rgba(239,68,68,0.55)] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Build With Us →
                </a>
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center rounded-[11px] border border-slate-300 bg-white px-5 text-[0.92rem] font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  Explore Services →
                </Link>
                <Link
                  href="/indichat-organization"
                  className="inline-flex h-11 items-center rounded-[11px] bg-emerald-600 px-5 text-[0.92rem] font-bold text-white shadow-sm transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
                >
                  Highlight: IndiChat Org →
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <HeroStageWindow />
            </Reveal>
          </div>

          {/* KPI STRIP */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-red-300 dark:border-white/10 dark:bg-[#0d0f18]/90 dark:backdrop-blur-md dark:hover:border-red-500/40">
              <div className="font-mono text-[0.7rem] font-bold text-red-600 dark:text-red-300">
                01 // LIVE PROOF
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-slate-950 dark:text-white">
                4 Live Products
              </div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600 dark:text-slate-400">
                IndiChat Org, IndiChat, Heartbeat &amp; GitSQL
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-xs dark:border-emerald-400/35 dark:from-emerald-500/15 dark:to-[#0d0f18]">
              <div className="font-mono text-[0.7rem] font-bold text-emerald-700 dark:text-emerald-300">
                02 // FLAGSHIP HIGHLIGHT
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-emerald-700 dark:text-emerald-300">
                IndiChat Org (5-in-1)
              </div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600 dark:text-slate-300">
                Unified E2EE team suite on Web + Roadmap
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-amber-300 dark:border-white/10 dark:bg-[#0d0f18]/90 dark:backdrop-blur-md dark:hover:border-amber-400/40">
              <div className="font-mono text-[0.7rem] font-bold text-amber-600 dark:text-amber-300">
                03 // VELOCITY
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-slate-950 dark:text-white">
                48-Hr Kickoff
              </div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600 dark:text-slate-400">
                Dedicated squads &amp; rapid architecture scoping
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-300 dark:border-white/10 dark:bg-[#0d0f18]/90 dark:backdrop-blur-md dark:hover:border-indigo-400/40">
              <div className="font-mono text-[0.7rem] font-bold text-indigo-600 dark:text-indigo-300">
                04 // GUARANTEE
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-slate-950 dark:text-white">
                NDA &amp; 100% IP
              </div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600 dark:text-slate-400">
                Full repository, infra &amp; schema ownership
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: ECOSYSTEM & LIVE PLATFORM TRUST MARQUEE */}
      <section className="overflow-hidden border-b border-slate-200 bg-slate-50 py-6 dark:border-white/10 dark:bg-[#0a0b12]">
        <div className="mb-3.5 text-center font-mono text-[0.72rem] uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
          Live Production Platforms &amp; Core Engineering Standards
        </div>
        <div className="trust-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item.label}-${i}`}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 font-mono text-[0.78rem] font-semibold text-slate-800 shadow-2xs dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
            >
              <span className={`h-2 w-2 rounded-full ${item.dot}`} />
              {item.label}
            </span>
          ))}
        </div>
      </section>

      {/* SECTION 02: THE INNO · DARE · DEVIL ETHOS TRIAD */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <span className="eyebrow-line eyebrow-crimson">01 // Why InnoDareDevil</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Innovative. Challenge-Ready.
                <br />
                Fearless Like Lucifer.
              </h2>
            </Reveal>
            <p className="max-w-[460px] text-[0.98rem] text-slate-600">
              Our name is our engineering code. We don&apos;t hide behind layers of account managers
              or safe templates—we take on the hardest systems and ship them.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-[20px] border border-indigo-200 bg-white p-7 text-slate-950 shadow-xs transition hover:-translate-y-1 hover:border-indigo-400 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0d0f18] dark:to-[#07080d] dark:text-white dark:hover:border-indigo-400/60">
              <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200">
                01 // INNO — INNOVATIVE
              </span>
              <h3 className="mt-4 text-[1.35rem] font-bold">Invent What Others Only Pitch</h3>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-slate-600 dark:text-slate-400">
                From Git-backed relational SQL wire protocols to 5-in-1 E2EE team workspaces and
                citation-grounded RAG engines, we engineer original software—not cookie-cutter
                clones.
              </p>
              <span className="pointer-events-none absolute right-4 -bottom-3 select-none text-[4.2rem] font-black tracking-tighter text-indigo-950/[0.04] dark:text-white/[0.04]">
                INNO
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[20px] border border-amber-200 bg-white p-7 text-slate-950 shadow-xs transition hover:-translate-y-1 hover:border-amber-400 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0d0f18] dark:to-[#07080d] dark:text-white dark:hover:border-amber-400/60">
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-amber-800 dark:border-amber-400/40 dark:bg-amber-500/15 dark:text-amber-300">
                02 // DARE — READY FOR CHALLENGES
              </span>
              <h3 className="mt-4 text-[1.35rem] font-bold">Bring Your Hardest Brief</h3>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-slate-600 dark:text-slate-400">
                Legacy monolith rescue, multi-tenant RBAC isolation, low-latency WebRTC, or
                zero-downtime data migrations—we step up when timelines and stakes are high.
              </p>
              <span className="pointer-events-none absolute right-4 -bottom-3 select-none text-[4.2rem] font-black tracking-tighter text-amber-950/[0.04] dark:text-white/[0.04]">
                DARE
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[20px] border border-red-200 bg-gradient-to-br from-red-50/70 to-white p-7 text-slate-950 shadow-xs transition hover:-translate-y-1 hover:border-red-400 dark:border-red-500/25 dark:from-[#120b10] dark:to-[#07080d] dark:text-white dark:hover:border-red-500/75 dark:hover:shadow-[0_22px_50px_-14px_rgba(239,68,68,0.28)]">
              <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-red-700 dark:border-red-400/40 dark:bg-red-500/15 dark:text-red-300">
                03 // DEVIL — FEARLESS EXECUTION
              </span>
              <h3 className="mt-4 text-[1.35rem] font-bold">Zero Fear. Pure Ownership.</h3>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-slate-600 dark:text-slate-400">
                Unshakeable under production pressure. Direct senior builders, radical honesty on
                architecture trade-offs, strict security boundaries, and 100% IP in your hands.
              </p>
              <span className="pointer-events-none absolute right-4 -bottom-3 select-none text-[4.2rem] font-black tracking-tighter text-red-600/[0.06]">
                DEVIL
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <strong className="text-[1.05rem] font-bold text-slate-950">
                  4 Live Production Systems
                </strong>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-emerald-700">
                  PROVEN
                </span>
              </div>
              <p className="mt-2.5 text-[0.88rem] text-slate-600">
                We run our own SaaS, E2EE messaging, SQL wire, and uptime telemetry products in
                production.
              </p>
            </div>
            <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <strong className="text-[1.05rem] font-bold text-slate-950">
                  NDA &amp; 100% IP Ownership
                </strong>
                <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-red-700">
                  CONTRACTUAL
                </span>
              </div>
              <p className="mt-2.5 text-[0.88rem] text-slate-600">
                Mutual NDA before scoping and full source, database schema, and cloud ownership from
                commit one.
              </p>
            </div>
            <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <strong className="text-[1.05rem] font-bold text-slate-950">
                  Playwright &amp; OWASP Gates
                </strong>
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-indigo-700">
                  VERIFIED
                </span>
              </div>
              <p className="mt-2.5 text-[0.88rem] text-slate-600">
                Strict TypeScript, Zod validation, CSRF/RBAC enforcement, and automated E2E
                regression suites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: ENGINEERING SERVICES WITH VISUAL MINI-DIAGRAMS */}
      <section id="services" className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <span className="eyebrow-line">01 // Engineering Services</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Capabilities Designed for
                <br />
                Real Production Load.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col items-start gap-3.5">
              <p className="max-w-[440px] text-[0.98rem] text-slate-600">
                Six specialized practices led by engineers who also build and maintain live
                production systems.
              </p>
              <Link
                href="/services"
                className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                Explore Full Services &amp; Models →
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dbServices.length > 0 ? (
              dbServices.map((svc, idx) => (
                <StaggerItem key={svc.id}>
                  <Link
                    href={`/services#${svc.slug}`}
                    className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                          <Code2 className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-indigo-700">
                          {String(idx + 1).padStart(2, "0")} · Published
                        </span>
                      </div>
                      <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">{svc.title}</h3>
                      <p className="mt-2 text-[0.92rem] text-slate-600">{svc.summary}</p>
                    </div>
                    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem] text-indigo-600">
                      sortOrder: {svc.sortOrder} · Explore →
                    </div>
                  </Link>
                </StaggerItem>
              ))
            ) : (
              <>
                <StaggerItem>
              <Link
                href="/services#product-engineering"
                className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-indigo-700">
                      01 · MVP &amp; Scale
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">
                    Product Engineering
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-slate-600">
                    Next.js, React, Angular &amp; mobile builds engineered for rapid iteration and
                    crisp UX.
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem]">
                  <div className="flex justify-between text-slate-500">
                    <span>build.strict</span>
                    <span className="font-bold text-emerald-600">PASS · 0 ERR</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[92%] bg-gradient-to-r from-indigo-600 to-emerald-500" />
                  </div>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                href="/services#saas"
                className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <LayoutGrid className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-indigo-700">
                      02 · Multi-Tenant
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">SaaS Platforms</h3>
                  <p className="mt-2 text-[0.92rem] text-slate-600">
                    Workspace isolation, 8-tier RBAC, onboarding gates, billing flows, and immutable
                    audit logs.
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem]">
                  <div className="flex justify-between">
                    <span className="text-slate-600">tenant_rbac</span>
                    <span className="font-bold text-indigo-600">SHA-256 LOG</span>
                  </div>
                  <div className="mt-2 flex gap-1.5 text-[0.68rem]">
                    <span className="rounded border border-slate-200 bg-white px-2 py-0.5">Admin</span>
                    <span className="rounded border border-slate-200 bg-white px-2 py-0.5">Member</span>
                    <span className="rounded border border-slate-200 bg-white px-2 py-0.5">Audit</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                href="/services#ai"
                className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-indigo-700">
                      03 · RAG &amp; Agents
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">
                    Applied AI Systems
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-slate-600">
                    Citation-backed RAG retrieval, custom copilots, and workflow agents with
                    deterministic guardrails.
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem]">
                  <div className="flex justify-between">
                    <span className="text-slate-600">rag.grounding</span>
                    <span className="font-bold text-violet-600">CITED SOURCES</span>
                  </div>
                  <div className="mt-2 text-slate-600">Query → Vector Index → Verified Context</div>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                href="/services#cloud"
                className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                      <Cloud className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-slate-700">
                      04 · Observability
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">
                    Cloud &amp; DevOps
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-slate-600">
                    Docker/Kubernetes clusters, programmable DNS zone APIs, cron watchdogs, and
                    CI/CD.
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem]">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">probe.latency</span>
                    <span className="font-bold text-sky-600">38.4 ms</span>
                  </div>
                  <svg width="100%" height="26" viewBox="0 0 220 26" className="mt-1" aria-hidden="true">
                    <polyline
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth="2"
                      points="0,20 28,16 55,18 82,10 110,14 140,7 170,12 200,6 220,9"
                    />
                  </svg>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link
                href="/services#realtime"
                className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-emerald-700">
                      05 · Real-Time
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">
                    E2EE &amp; WebRTC
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-slate-600">
                    Low-latency chat, P2P HD voice/video meetings, collaborative docs, and
                    device-side locking.
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem]">
                  <div className="flex justify-between">
                    <span className="text-slate-600">lock.verify</span>
                    <span className="font-bold text-emerald-600">60-DIGIT E2EE</span>
                  </div>
                  <div className="mt-2 text-slate-600">WebRTC P2P · Live Ticks · Co-Editing</div>
                </div>
              </Link>
            </StaggerItem>

                <StaggerItem>
              <Link
                href="/services#squads"
                className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Users className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-indigo-700">
                      06 · Teams &amp; QA
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold text-slate-950">
                    Dedicated Squads &amp; QA
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-slate-600">
                    Senior full-stack builders integrated with your backlog, Playwright E2E, and
                    OWASP checks.
                  </p>
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[0.75rem]">
                  <div className="flex justify-between">
                    <span className="text-slate-600">qa.playwright</span>
                    <span className="font-bold text-emerald-600">100% IP YOURS</span>
                  </div>
                  <div className="mt-2 text-slate-600">NDA Day One · Weekly Demos</div>
                </div>
              </Link>
            </StaggerItem>
              </>
            )}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 04: INDUSTRIES & DOMAINS */}
      <section id="industries" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <span className="eyebrow-line eyebrow-crimson">03 // Industries</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Your Industry, Our Fearless Execution.
              </h2>
            </Reveal>
            <p className="max-w-[450px] text-[0.98rem] text-slate-600">
              Every sector has strict compliance, latency, and UX demands. We pair domain-aware
              architecture with battle-tested code.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {INDUSTRIES_LIST.map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-[0.9rem] font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:border-red-500 hover:shadow-sm"
              >
                <span>{ind.name}</span>
                <span className="font-mono text-[0.68rem] font-semibold text-slate-500">
                  {ind.tag}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: INTERACTIVE TABBED TECHNOLOGY STACK */}
      <section id="tech-stack" className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <span className="eyebrow-line">04 // Technology Stack</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Technologies &amp; Platforms We Command.
              </h2>
            </Reveal>
            <p className="max-w-[450px] text-[0.98rem] text-slate-600">
              From modern TypeScript front-ends and AI agent frameworks to relational wire protocols
              and Kubernetes clusters.
            </p>
          </div>

          <TechStackTabs />
        </div>
      </section>

      {/* SECTION 06: FLAGSHIP PRODUCT SPOTLIGHT (INDICHAT FOR ORGANIZATION) */}
      <section id="products" className="bg-[#07090f] py-20 text-white md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <span className="eyebrow-line eyebrow-line-dark">
                02 // Proof of Craft — Live Products
              </span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white md:text-[2.6rem]">
                Software We Ship &amp; Operate Ourselves.
              </h2>
            </Reveal>
            <Link
              href="/products"
              className="inline-flex h-9 items-center self-start rounded-lg border border-white/20 bg-white/5 px-4 text-[0.84rem] font-semibold text-white transition hover:bg-white/10"
            >
              View Full Product Catalog →
            </Link>
          </div>

          <Reveal className="mt-10">
            <div
              id="indichat-org"
              className="rounded-[24px] border border-emerald-500/30 bg-gradient-to-br from-[#0c141d] via-[#0a0f18] to-[#081512] p-6 md:p-10"
            >
              <div className="grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[0.72rem] font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Flagship Highlight · indichat.info/organization
                  </span>
                  <h3 className="mt-4 text-[1.8rem] font-bold leading-[1.15] text-white md:text-[2.3rem]">
                    IndiChat for Organization:
                    <br />
                    <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                      5 Team Tools in 1 Private App.
                    </span>
                  </h3>
                  <p className="mt-3.5 text-[0.96rem] leading-[1.7] text-slate-400">
                    Replaces separate chat, audio drop-in, video meeting, shared doc/Kanban, and
                    third-party IT screen help tools inside one ad-free E2EE company workspace—while
                    separating personal chats from work.
                  </p>

                  <div className="mt-5 grid gap-2.5">
                    {[
                      ["01", "Channels & 1-Click Huddles", "Organized rooms (#product-launch), threads & drop-in voice"],
                      ["02", "Browser Video & Breakouts", "Host waiting rooms, live captions & breakout groups"],
                      ["03", "Live Docs, Kanban & Calendars", "Simultaneous co-editing and status boards beside chat"],
                      ["04", "12-Digit Consent-First Help", "Explicit employee Approve prompt & 1-tap disconnect"],
                    ].map(([num, title, desc]) => (
                      <div
                        key={num}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                      >
                        <span className="font-mono text-[0.82rem] font-bold text-emerald-400">
                          {num}
                        </span>
                        <div>
                          <strong className="text-[0.9rem] text-white">{title}</strong>
                          <div className="text-[0.8rem] text-slate-400">{desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/indichat-organization"
                      className="inline-flex h-11 items-center rounded-[11px] bg-emerald-600 px-5 text-[0.9rem] font-semibold text-white transition hover:bg-emerald-500"
                    >
                      Explore Full Organization Suite →
                    </Link>
                    <a
                      href="https://www.indichat.info/organization"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center rounded-[11px] border border-white/20 bg-white/5 px-5 text-[0.9rem] font-semibold text-white transition hover:bg-white/10"
                    >
                      Visit Live Site ↗
                    </a>
                  </div>
                </div>

                <OrgSimulatorWindow />
              </div>

              <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[0.86rem] text-slate-300">
                  <strong className="mb-1 block text-emerald-400">
                    ● Available Today (Live on Web)
                  </strong>
                  Channels, huddles, browser meetings, shared docs, Kanban &amp; 12-digit help
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[0.86rem] text-slate-300">
                  <strong className="mb-1 block text-sky-400">◐ In Active Development</strong>
                  Native desktop &amp; mobile org apps, file vaults &amp; IT logout console
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[0.86rem] text-slate-300">
                  <strong className="mb-1 block text-indigo-400">◌ Upcoming Roadmap</strong>
                  Automatic meeting recaps, no-code approval forms &amp; partner rooms
                </div>
              </div>
            </div>
          </Reveal>

          {/* Sibling 3 Live Products (or DB Featured Products when populated) */}
          {dbProducts.length > 0 && (
            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {dbProducts.map((prod) => (
                <article
                  key={prod.id}
                  className="flex flex-col justify-between rounded-[18px] border border-emerald-400/25 bg-[#0d111a] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-[1.2rem] font-bold text-white">{prod.name}</h3>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase text-emerald-300">
                        {prod.lifecycleStatus}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[0.89rem] text-slate-400">{prod.summary}</p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                    >
                      Inspect Product →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="mt-7 grid gap-6 lg:grid-cols-3">
            <article className="flex flex-col justify-between rounded-[18px] border border-white/10 bg-[#0d111a] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[1.2rem] font-bold text-white">IndiChat</h3>
                  <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-sky-300">
                    v1.0 Live
                  </span>
                </div>
                <p className="mt-2.5 text-[0.89rem] text-slate-400">
                  Liquid Glass E2EE messaging, WebRTC HD calls, 24h Moments, Circles &amp; ₹ Pay
                  across 6+ OS.
                </p>
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex justify-between text-[0.74rem] text-slate-400">
                    <span>60-Digit Verified</span>
                    <span className="text-cyan-400">✓✓ Read</span>
                  </div>
                  <div className="mt-2 rounded-lg bg-cyan-500/10 px-2.5 py-1.5 text-[0.78rem] text-cyan-200">
                    IndiChat ₹ Pay · ₹1,250 settled
                  </div>
                </div>
              </div>
              <div className="mt-5 flex gap-2.5">
                <Link
                  href="/products#indichat"
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                >
                  Details →
                </Link>
                <a
                  href="https://www.indichat.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                >
                  indichat.info ↗
                </a>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[18px] border border-white/10 bg-[#0d111a] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[1.2rem] font-bold text-white">ServerHeartbeat</h3>
                  <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-sky-300">
                    Self-Hosted
                  </span>
                </div>
                <p className="mt-2.5 text-[0.89rem] text-slate-400">
                  HTTP/TCP/SSL &amp; /health probes, multi-resolver DNS zone APIs, cron watchdogs
                  &amp; OTA mobile.
                </p>
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono">
                  <div className="flex justify-between text-[0.74rem]">
                    <span className="text-emerald-300">● 200 OK · API</span>
                    <span className="text-sky-300">38.4 ms</span>
                  </div>
                  <div className="mt-2 flex gap-1.5 text-[0.7rem] text-slate-400">
                    <span>/hb/backup</span>
                    <span>·</span>
                    <span>CF / DO / Porkbun</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex gap-2.5">
                <Link
                  href="/products#server-heartbeat"
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                >
                  Details →
                </Link>
                <a
                  href="https://server-heartbeat.innodaredevil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                >
                  Live Hub ↗
                </a>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[18px] border border-white/10 bg-[#0d111a] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[1.2rem] font-bold text-white">GitSQL</h3>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-emerald-300">
                    Wire v3.0
                  </span>
                </div>
                <p className="mt-2.5 text-[0.89rem] text-slate-400">
                  Relational SQL databases stored inside your GitHub repos with :5432/:6432 Wire,
                  PR diffs &amp; RBAC.
                </p>
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono">
                  <div className="text-[0.75rem] text-emerald-300">
                    SELECT * FROM ledger JOIN orgs…
                  </div>
                  <div className="mt-2 flex justify-between text-[0.7rem] text-slate-400">
                    <span>1.42 ms · PR #1</span>
                    <span>8-Tier RBAC</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex gap-2.5">
                <Link
                  href="/products#git-sql"
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                >
                  Details →
                </Link>
                <a
                  href="https://git-sql.innodaredevil.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 bg-white/5 px-3 text-[0.8rem] font-semibold text-white hover:bg-white/10"
                >
                  Live Site ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 07: HOW WE WORK (4 FEARLESS STEPS) + INLINE DEVIL CTA BANNER */}
      <section id="how-we-work" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <span className="eyebrow-line eyebrow-crimson">06 // How We Work</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Get Started in 4 Fearless Steps.
              </h2>
            </Reveal>
            <Link
              href="/work"
              className="inline-flex h-9 items-center self-start rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              Inspect Architecture &amp; Stack →
            </Link>
          </div>

          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["STEP 01", "Share Requirements", "Tell us your product goals, technical constraints, and compliance needs under mutual NDA.", "crimson"],
              ["STEP 02", "Meet Your Squad", "We pair you directly with senior full-stack, AI, and cloud engineers matched to your stack.", "indigo"],
              ["STEP 03", "Build & Ship Sprints", "Rapid typed schemas, continuous live previews, strict TypeScript checks, and weekly demos.", "indigo"],
              ["STEP 04", "Scale & Own 100% IP", "Playwright E2E validation, telemetry watchdogs, and complete repository ownership.", "emerald"],
            ].map(([step, title, desc, tone]) => (
              <StaggerItem key={String(step)}>
                <div className="h-full rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs">
                  <span
                    className={
                      tone === "crimson"
                        ? "inline-block rounded-full border border-red-200 bg-red-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-red-700"
                        : tone === "emerald"
                          ? "inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-emerald-700"
                          : "inline-block rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-indigo-700"
                    }
                  >
                    {step}
                  </span>
                  <h3 className="mt-4 text-[1.12rem] font-bold text-slate-950">{title}</h3>
                  <p className="mt-2 text-[0.9rem] text-slate-600">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="cta-banner-devil mt-8 flex flex-wrap items-center justify-between gap-6 rounded-[24px] p-7 text-white md:p-9">
            <div>
              <span className="inline-block rounded-full border border-red-400/40 bg-red-500/15 px-3 py-1 font-mono text-[0.7rem] font-bold text-red-300">
                48-HOUR SQUAD ALLOCATION
              </span>
              <h3 className="mt-3 text-[1.45rem] font-extrabold md:text-[1.85rem]">
                Ready to Build Without Fear?
              </h3>
              <p className="mt-1.5 max-w-[560px] text-[0.95rem] text-slate-300">
                Bring your hardest product challenge. We&apos;ll scope the architecture and assemble
                your squad in 48 hours.
              </p>
            </div>
            <a
              href="#inquiry"
              className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-red-700 px-6 text-[0.92rem] font-semibold text-white shadow-[0_10px_28px_-6px_rgba(239,68,68,0.55)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Start Scoping Now →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 08: CASE STUDIES & ARCHITECTURE BLUEPRINTS */}
      <section id="case-studies" className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <span className="eyebrow-line">07 // Case Studies &amp; Blueprints</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Real Architecture. Verified Impact.
              </h2>
            </Reveal>
            <Link
              href="/work"
              className="inline-flex h-9 items-center self-start rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Explore All Blueprints →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {(dbProjects.length > 0
              ? dbProjects.map((p) => ({
                  tag: p.isSample ? "SAMPLE BLUEPRINT" : "CASE STUDY",
                  read: "Architecture",
                  title: p.title,
                  desc: p.summary,
                  href: `/portfolio/${p.slug}`,
                  tone: p.isSample ? "indigo" : "emerald",
                }))
              : [
                  {
                    tag: "E2EE WORKSPACE",
                    read: "6 min read",
                    title: "IndiChat Organization: Unifying 5 Team Tools in 1 Private App",
                    desc: "Combining channels, huddles, browser video with waiting rooms, live docs/Kanban, and consent-first 12-digit IT help under one E2EE roof.",
                    href: "/indichat-organization",
                    tone: "emerald",
                  },
                  {
                    tag: "DEVTOOLS / SQL",
                    read: "7 min read",
                    title: "GitSQL: PostgreSQL Wire v3.0 Protocol Over GitHub Repositories",
                    desc: "Implementing :5432/:6432 wire compatibility, PR-based schema diffs, and 8-tier RBAC so teams query Git repos like standard Postgres.",
                    href: "/products#git-sql",
                    tone: "indigo",
                  },
                  {
                    tag: "OBSERVABILITY",
                    read: "5 min read",
                    title: "ServerHeartbeat: Multi-Resolver DNS & Self-Hosted Probe Telemetry",
                    desc: "Unified HTTP/TCP/SSL probes, Cloudflare/DigitalOcean/Porkbun DNS automation, and cron watchdogs with sub-40ms check pipelines.",
                    href: "/products#server-heartbeat",
                    tone: "crimson",
                  },
                  {
                    tag: "SAAS BLUEPRINT",
                    read: "8 min read",
                    title: "Multi-Tenant B2B SaaS Reference Stack with Zod & Audit Trails",
                    desc: "A hardened Next.js + MongoDB/PostgreSQL blueprint featuring strict tenant isolation, SHA-256 audit logs, and Playwright CI gates.",
                    href: "/work",
                    tone: "indigo",
                  },
                ]
            ).map((cs) => (
              <article
                key={cs.title}
                className="flex flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-7 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        cs.tone === "emerald"
                          ? "rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-emerald-700"
                          : cs.tone === "crimson"
                            ? "rounded-full bg-red-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-red-700"
                            : "rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-indigo-700"
                      }
                    >
                      {cs.tag}
                    </span>
                    <span className="font-mono text-[0.72rem] text-slate-500">{cs.read}</span>
                  </div>
                  <h3 className="mt-3.5 text-[1.2rem] font-bold text-slate-950">{cs.title}</h3>
                  <p className="mt-2 text-[0.9rem] text-slate-600">{cs.desc}</p>
                </div>
                <Link
                  href={cs.href}
                  className="mt-5 inline-flex h-9 items-center self-start rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Inspect Case Study →
                </Link>
              </article>
            ))}
          </div>

          {dbProjects.length > 0 && (
            <div className="mt-7 rounded-[18px] border border-slate-200 bg-white p-7">
              <span className="eyebrow-line">Published Portfolio</span>
              <div className="mt-4 flex flex-wrap gap-3">
                {dbProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    href={`/portfolio/${proj.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-indigo-600 hover:border-indigo-300 hover:underline"
                  >
                    {proj.title}
                    {proj.isSample && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.65rem] text-amber-800">
                        Sample
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 09: DEDICATED REMOTE SQUADS & INQUIRY SCOPING */}
      <section id="inquiry" className="bg-[#050509] py-20 text-white md:py-24">
        <div className="mx-auto mb-10 max-w-[1260px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-7">
            <div>
              <span className="eyebrow-line eyebrow-crimson-dark">
                08 // Dedicated Remote Squads
              </span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-white md:text-[2.5rem]">
                Build Your Fearless Engineering Team in 48 Hours.
              </h2>
              <p className="mt-2.5 max-w-[620px] text-[1rem] text-slate-400">
                Skip months of recruiting friction. Plug senior full-stack, AI, and cloud builders
                directly into your Slack, GitHub, and sprint cadence.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-red-700 px-6 text-[0.92rem] font-semibold text-white transition hover:brightness-110"
            >
              Open Full Contact Page →
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["48-Hr Fast Onboarding", "Matched with senior builders who ship from week one."],
              ["NDA Protected Contract", "Mutual confidentiality signed before technical discovery."],
              ["100% IP-Rights Ownership", "Every line of code, model prompt, and schema is yours."],
              ["Flexible Engagement", "Dedicated squad, fixed-scope MVP, or architecture sprint."],
              ["Timezone Compatibility", "Daily overlap for US, EU, UK, and APAC teams."],
              ["Zero-Fear QA Gates", "Playwright E2E, strict types, and OWASP checks included."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
              >
                <strong className="block text-[0.92rem] text-white">{title}</strong>
                <span className="mt-1 block text-[0.8rem] text-slate-400">{desc}</span>
              </div>
            ))}
          </div>
        </div>
        <ContactScopingForm source="homepage-inquiry" />
      </section>

      {/* SECTION 10: FAQ ACCORDION (2-COLUMN STICKY) */}
      <section id="faq" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <span className="eyebrow-line eyebrow-crimson">09 // FAQ</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.5rem]">
                Frequently Asked Questions.
              </h2>
              <p className="mt-3 max-w-[420px] text-[0.98rem] text-slate-600">
                Everything founders and CTOs ask before kicking off a build with InnoDareDevil.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Contact Us to Know More →
              </Link>
            </div>
            <FaqAccordion items={dbFaqs.length > 0 ? dbFaqs : DEFAULT_FAQS} />
          </div>
        </div>
      </section>

      {/* SECTION 11: ENGINEERING INSIGHTS */}
      <section id="insights" className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-line">10 // Engineering Insights</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.5rem]">
                Technical Perspectives From Our Builders.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-100"
            >
              Read All Insights →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(dbPosts.length > 0
              ? dbPosts.map((p) => ({
                  tag: p.tag,
                  title: p.title,
                  desc: p.excerpt,
                  href: `/blog/${p.slug}`,
                }))
              : [
                  {
                    tag: "E2EE WORKSPACE",
                    title: "Why We Built 5 Team Tools Into One E2EE App",
                    desc: "Separating personal chats from work while unifying channels, WebRTC meetings, live docs/Kanban, and consent-first 12-digit IT help.",
                    href: "/insights",
                  },
                  {
                    tag: "DATABASE WIRE",
                    title: "Running PostgreSQL Wire v3.0 Over GitHub Repos",
                    desc: "How GitSQL brings PR-based schema diffs, branch isolation, and 8-tier RBAC to standard :5432/:6432 SQL clients.",
                    href: "/insights",
                  },
                  {
                    tag: "SECURITY & AI",
                    title: "Zero-Fear Production Guardrails for Next.js & RAG",
                    desc: "Why Zod boundary validation, HTTP-only cookies, cited RAG retrieval, and Playwright E2E gates prevent costly regressions.",
                    href: "/insights",
                  },
                ]
            ).map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="flex flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300"
              >
                <div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[0.68rem] font-bold text-slate-700">
                    {post.tag}
                  </span>
                  <h3 className="mt-3.5 text-[1.08rem] font-bold text-slate-950">{post.title}</h3>
                  <p className="mt-2 text-[0.88rem] text-slate-600">{post.desc}</p>
                </div>
                <span className="mt-4 font-mono text-[0.76rem] font-semibold text-indigo-600">
                  Read Perspective →
                </span>
              </Link>
            ))}
          </div>

          {dbTestimonials.length > 0 && (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {dbTestimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-[18px] border border-slate-200 bg-white p-6"
                >
                  <p className="text-[0.94rem] leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 font-mono text-[0.76rem] font-semibold text-slate-900">
                    {t.authorName}
                    {t.authorRole || t.companyName
                      ? ` · ${[t.authorRole, t.companyName].filter(Boolean).join(", ")}`
                      : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 12: CLOSING CTA */}
      <section className="bg-[#07090f] py-20 text-white">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-7 px-6">
          <div>
            <span className="eyebrow-line eyebrow-crimson-dark">11 // Dare to Build Beyond</span>
            <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-white md:text-[2.5rem]">
              Have an Ambitious Product in Mind?
            </h2>
            <p className="mt-2.5 max-w-[600px] text-[1rem] text-slate-400">
              Partner with InnoDareDevil for fearless custom software and AI engineering—or bring
              IndiChat for Organization to your company.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-red-700 px-6 text-[0.92rem] font-semibold text-white transition hover:brightness-110"
            >
              Start Project Scoping →
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-[11px] border border-white/20 bg-white/5 px-6 text-[0.92rem] font-semibold text-white transition hover:bg-white/10"
            >
              About InnoDareDevil →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
