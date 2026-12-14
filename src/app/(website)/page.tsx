import type { Metadata } from "next";
import Link from "next/link";
import { Cloud, Code2, Cpu, LayoutGrid, ShieldCheck, Users } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { HeroStageWindow, OrgSimulatorWindow } from "@/components/sections/home-interactive";
import { ContactScopingForm } from "@/components/sections/contact-scoping-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { getHomeContent } from "@/features/public-content/queries";

export const metadata: Metadata = {
  title: "InnoDareDevil | Software, AI Engineering & Flagship Platforms",
  description:
    "InnoDareDevil partners with startups and enterprises to engineer custom software, AI systems, SaaS, and cloud platforms—proven by IndiChat for Organization, IndiChat, ServerHeartbeat, and GitSQL.",
};

export default async function HomePage() {
  let dbServices: Array<{ id: string; title: string; slug: string; summary: string; sortOrder: number }> = [];
  let dbProducts: Array<{ id: string; name: string; slug: string; summary: string; lifecycleStatus: string }> = [];
  let dbProjects: Array<{ id: string; title: string; slug: string; summary: string; isSample: boolean }> = [];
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
      {/* SECTION 00: STUDIO HERO */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-[radial-gradient(ellipse_65%_50%_at_85%_10%,rgba(79,70,229,0.08),transparent_70%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] py-14 dark:border-white/10 dark:bg-[radial-gradient(ellipse_65%_50%_at_85%_10%,rgba(99,102,241,0.14),transparent_70%),linear-gradient(180deg,#07090f_0%,#0b101a_100%)] md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr]">
            <Reveal>
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-[0.72rem] font-bold tracking-[0.04em] text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200">
                  INNODAREDEVIL // DARE TO INNOVATE. BUILD BEYOND.
                </span>
                <Link
                  href="/indichat-organization"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[0.72rem] font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Flagship: IndiChat Organization →
                </Link>
              </div>

              <h1 className="text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-slate-950 sm:text-[3.35rem] lg:text-[3.85rem]">
                Engineering
                <br />
                Software &amp; AI
                <br />
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
                  Built to Scale.
                </span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[1.05rem] leading-[1.68] text-slate-600">
                We partner with startups and enterprises to architect custom web, SaaS, AI, and
                cloud platforms—proven every day by the live production software we build and
                operate in-house.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center rounded-[11px] bg-indigo-600 px-5 text-[0.92rem] font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                  Scope Your Project →
                </Link>
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center rounded-[11px] border border-slate-300 bg-white px-5 text-[0.92rem] font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  Explore Services →
                </Link>
                <Link
                  href="/indichat-organization"
                  className="inline-flex h-11 items-center rounded-[11px] bg-emerald-600 px-5 text-[0.92rem] font-semibold text-white shadow-sm transition hover:bg-emerald-700"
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
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="font-mono text-[0.7rem] font-bold text-indigo-600">01 // FOCUS</div>
              <div className="mt-1 text-[1.15rem] font-bold text-slate-950">
                Custom Software &amp; AI
              </div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600">
                Full-stack, SaaS, RAG &amp; real-time infra
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-xs">
              <div className="font-mono text-[0.7rem] font-bold text-emerald-700">
                02 // FLAGSHIP HIGHLIGHT
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-emerald-700">
                IndiChat Org (5-in-1)
              </div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600">
                Unified E2EE team suite on Web + Roadmap
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="font-mono text-[0.7rem] font-bold text-indigo-600">
                03 // PROOF OF CRAFT
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-slate-950">4 Live Products</div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600">
                IndiChat Org, IndiChat, Heartbeat &amp; GitSQL
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="font-mono text-[0.7rem] font-bold text-indigo-600">
                04 // GUARANTEE
              </div>
              <div className="mt-1 text-[1.15rem] font-bold text-slate-950">NDA &amp; 100% IP</div>
              <div className="mt-0.5 text-[0.8rem] text-slate-600">
                Full repository &amp; schema ownership
              </div>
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

      {/* SECTION 02: FLAGSHIP PRODUCT SPOTLIGHT (INDICHAT FOR ORGANIZATION) */}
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

      {/* SECTION 03: DELIVERY & CROSS-LINKS */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <span className="eyebrow-line">03 // How We Deliver</span>
              <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-950 md:text-[2.6rem]">
                Built Around Clarity &amp; Ownership.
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
              ["PHASE 01", "Discovery & NDA", "Technical scoping, compliance boundaries, and mutual NDA before code.", false],
              ["PHASE 02", "Schema & Design", "Typed APIs, database indexes, RBAC matrix, and UI component blueprints.", false],
              ["PHASE 03", "Iterative Sprints", "Continuous live previews, strict TypeScript checks, and peer reviews.", false],
              ["PHASE 04", "QA & Handover", "Playwright E2E validation, telemetry, and 100% repository ownership.", true],
            ].map(([phase, title, desc, emerald]) => (
              <StaggerItem key={String(phase)}>
                <div className="h-full rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs">
                  <span
                    className={
                      emerald
                        ? "inline-block rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-emerald-700"
                        : "inline-block rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-bold text-indigo-700"
                    }
                  >
                    {phase}
                  </span>
                  <h3 className="mt-4 text-[1.12rem] font-bold text-slate-950">{title}</h3>
                  <p className="mt-2 text-[0.9rem] text-slate-600">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[18px] border border-slate-200 bg-slate-50 p-7">
              <div>
                <span className="eyebrow-line">Work &amp; Case Studies</span>
                <h3 className="mt-3 text-[1.25rem] font-bold text-slate-950">
                  Architecture Breakdowns &amp; Sample Blueprints
                </h3>
                <p className="mt-2 text-[0.92rem] text-slate-600">
                  Explore deep dives on IndiChat Organization, ServerHeartbeat, GitSQL, and labeled
                  client SaaS reference stacks.
                </p>
                {dbProjects.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {dbProjects.map((proj) => (
                      <li key={proj.id}>
                        <Link
                          href={`/portfolio/${proj.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline"
                        >
                          {proj.title}
                          {proj.isSample && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.65rem] text-amber-800">
                              Sample
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <Link
                href="/work"
                className="mt-6 inline-flex h-9 items-center self-start rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-100"
              >
                Browse Work →
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-[18px] border border-slate-200 bg-slate-50 p-7">
              <div>
                <span className="eyebrow-line">Engineering Insights</span>
                <h3 className="mt-3 text-[1.25rem] font-bold text-slate-950">
                  Technical Perspectives from Our Builders
                </h3>
                <p className="mt-2 text-[0.92rem] text-slate-600">
                  Read technical notes on 5-in-1 E2EE team tooling, Git-native SQL schemas, and
                  Next.js + MongoDB security.
                </p>
              </div>
              <Link
                href="/insights"
                className="mt-6 inline-flex h-9 items-center self-start rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-100"
              >
                Read Insights →
              </Link>
            </div>
          </div>

          {dbTestimonials.length > 0 && (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {dbTestimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-[18px] border border-slate-200 bg-slate-50 p-6"
                >
                  <p className="text-[0.94rem] leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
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

          {dbFaqs.length > 0 && (
            <div className="mt-10">
              <h3 className="mb-4 text-[1.25rem] font-bold text-slate-950">
                Frequently Asked Questions
              </h3>
              <FaqAccordion items={dbFaqs} />
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04: CLOSING CTA & INQUIRY SCOPING */}
      <section id="inquiry" className="bg-[#07090f] py-20 text-white">
        <div className="mx-auto mb-14 flex max-w-[1260px] flex-wrap items-center justify-between gap-7 px-6">
          <div>
            <span className="eyebrow-line eyebrow-line-dark">04 // Start a Conversation</span>
            <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-white md:text-[2.5rem]">
              Have an Ambitious Product in Mind?
            </h2>
            <p className="mt-2.5 max-w-[600px] text-[1rem] text-slate-400">
              Partner with InnoDareDevil for custom software and AI engineering—or bring IndiChat
              for Organization to your company.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[11px] bg-indigo-600 px-6 text-[0.92rem] font-semibold text-white transition hover:bg-indigo-500"
            >
              Open Full Contact Page →
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-[11px] border border-white/20 bg-white/5 px-6 text-[0.92rem] font-semibold text-white transition hover:bg-white/10"
            >
              About InnoDareDevil →
            </Link>
          </div>
        </div>
        <ContactScopingForm source="homepage-inquiry" />
      </section>
    </main>
  );
}
