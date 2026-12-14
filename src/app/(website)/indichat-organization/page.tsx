import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { OrgSimulatorWindow } from "@/components/sections/home-interactive";
import { FaqAccordion } from "@/components/sections/faq-accordion";

export const metadata: Metadata = {
  title: "IndiChat for Organization — 5-in-1 Private Team Suite",
  description:
    "Flagship highlight: IndiChat for Organization combines team channels, 1-click voice huddles, browser video meetings with breakouts, live docs & Kanban boards, and 12-digit consent-first remote IT help inside one private app.",
};

const ORG_FAQS = [
  {
    q: "Do teammates need two separate apps for personal chats and work?",
    a: "No. One IndiChat app keeps personal chats and Moments strictly separated from company channels, docs, and video meetings.",
  },
  {
    q: "Can external guests join video meetings without installing software?",
    a: "Yes. Guests open the meeting link in any modern browser and wait in the Waiting Room until the host clicks Admit.",
  },
  {
    q: "Can IT support access someone's screen without permission?",
    a: "Never. The employee generates a one-time 12-digit code, clicks explicit Approve, and can disconnect in one tap at any moment.",
  },
  {
    q: "How does IndiChat protect organization data privacy?",
    a: "Device-side private locking protects messages before server transit, with zero ads or activity mining and instant 1-click lost-device revocation.",
  },
];

export default function IndiChatOrganizationPage() {
  return (
    <main id="top" className="flex-1">
      {/* Lucifer Hero */}
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 text-slate-950 dark:bg-[#050205] dark:text-white md:py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500 dark:text-zinc-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-950 dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-slate-950 dark:hover:text-white">Products</Link>
            <span>/</span>
            <span className="text-slate-900 dark:text-zinc-200">IndiChat for Organization</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-red-50 px-3.5 py-1 font-mono text-[0.72rem] font-semibold text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse dark:bg-orange-400" />
            FLAGSHIP HIGHLIGHT // https://www.indichat.info/organization
          </span>

          <h1 className="mt-5 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 dark:text-white md:text-[3.5rem]">
            Everything Your Team Needs
            <br />
            in{" "}
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent dark:from-red-400 dark:via-orange-400 dark:to-amber-300">
              One Private App.
            </span>
          </h1>
          <p className="mt-5 max-w-[680px] text-[1.05rem] leading-relaxed text-slate-600 dark:text-zinc-300">
            Instead of paying for and switching between separate chat, voice, video meeting,
            document, task, and remote IT help tools, IndiChat for Organization brings your whole
            company together inside one clean, ad-free E2EE workspace.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://www.indichat.info/organization"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-orange-600 px-5 text-[0.92rem] font-semibold text-white shadow-[0_0_20px_rgba(220,38,38,0.35)] transition hover:from-red-500 hover:to-orange-500"
            >
              Visit indichat.info/organization ↗
            </a>
            <a
              href="https://www.indichat.info/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-[11px] border border-red-200 bg-white px-5 text-[0.92rem] font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-500/30 dark:bg-[#12060a] dark:text-white dark:hover:border-red-500/60 dark:hover:bg-red-950/40"
            >
              Try Interactive Demo ↗
            </a>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[11px] bg-red-600 px-5 text-[0.92rem] font-semibold text-white transition hover:bg-red-500"
            >
              Inquire About Team Rollout →
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["5-in-1", "Work Tools Unified", "Zero separate tool sprawl"],
              ["6 Suites", "Live DB Modules", "Channels, Video, Docs, Help, Safety"],
              ["12-Digit", "Support Help Codes", "Explicit employee consent gated"],
              ["100% Lock", "Work / Personal Split", "Company-private isolation"],
            ].map(([num, title, sub]) => (
              <div
                key={title}
                className="lucifer-panel rounded-[18px] border border-red-200 bg-white p-5 dark:border-red-500/25"
              >
                <div className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-[1.65rem] font-bold text-transparent dark:from-red-400 dark:to-amber-300">
                  {num}
                </div>
                <div className="mt-1 text-[0.92rem] font-semibold text-slate-950 dark:text-white">{title}</div>
                <div className="text-[0.78rem] text-slate-600 dark:text-zinc-400">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Suite Walkthrough */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="eyebrow-line eyebrow-crimson">
                01 // Interactive Suite Walkthrough
              </span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.5rem]">
                One App. Zero Tool Sprawl.
              </h2>
            </div>
            <p className="max-w-[460px] text-[0.98rem] text-slate-600">
              Explore how IndiChat for Organization replaces five separate paid tools while keeping
              personal chats isolated.
            </p>
          </div>

          <Reveal className="mt-10">
            <div className="rounded-[24px] border border-red-200 bg-gradient-to-br from-[#fff5f5] via-white to-[#fff7ed] p-6 text-slate-950 shadow-[0_18px_45px_-20px_rgba(220,38,38,0.2)] dark:border-red-500/35 dark:bg-[radial-gradient(ellipse_60%_70%_at_90%_20%,rgba(220,38,38,0.22),transparent_65%),linear-gradient(135deg,#0b0408_0%,#15060c_55%,#090306_100%)] dark:text-white dark:shadow-[0_0_45px_rgba(220,38,38,0.16)] md:p-10">
              <div className="grid items-start gap-8 lg:grid-cols-2">
                <div className="grid gap-3">
                  <h3 className="mb-1 text-[1.2rem] font-bold text-slate-950 dark:text-white">
                    Five Tools Replaced Inside One App
                  </h3>
                  {[
                    ["01", "Standalone Chat → Channels & Replies", "#product-launch, #design-review & #support rooms with threads and pinned notes"],
                    ["02", "Drop-In Audio → 1-Click Voice Huddles", "Start live audio right inside any channel without scheduling calendar invites"],
                    ["03", "Paid Video Apps → Meetings & Breakouts", "Browser-joinable guest links, host Waiting Rooms, live captions & breakouts"],
                    ["04", "Docs & Tasks → Co-Edited Notes & Kanban", "Simultaneous document editing, visual status columns & shared calendars"],
                    ["05", "Remote IT Tools → 12-Digit Screen Help", "Zero silent access; temporary 12-digit code with explicit Approve & 1-tap exit"],
                  ].map(([num, title, desc]) => (
                    <div
                      key={num}
                      className="flex items-start gap-3 rounded-xl border border-red-200/70 bg-white/80 px-4 py-3 dark:border-red-500/20 dark:bg-[#14070d]/90"
                    >
                      <span className="font-mono text-[0.82rem] font-bold text-red-600 dark:text-orange-400">
                        {num}
                      </span>
                      <div>
                        <strong className="text-[0.92rem] text-slate-950 dark:text-white">{title}</strong>
                        <div className="mt-0.5 text-[0.8rem] text-slate-600 dark:text-zinc-400">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <OrgSimulatorWindow />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Honest Rollout Status */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <span className="eyebrow-line eyebrow-crimson">02 // Honest Rollout Status</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.5rem]">
            Available Today vs. Active Roadmap.
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[18px] border border-slate-200 bg-white p-7 shadow-xs">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                AVAILABLE TODAY · WEB
              </span>
              <h3 className="mt-4 text-[1.2rem] font-bold text-slate-950">
                Core Organization Hub
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.9rem] text-slate-600">
                <li>✓ Topic channels &amp; tidy reply threads</li>
                <li>✓ 1-click live audio huddles</li>
                <li>✓ Browser video meetings with waiting rooms &amp; captions</li>
                <li>✓ Real-time shared docs &amp; Kanban task boards</li>
                <li>✓ Consent-first 12-digit remote screen help</li>
              </ul>
            </div>

            <div className="rounded-[18px] border border-slate-200 bg-white p-7 shadow-xs">
              <span className="inline-block rounded-full bg-red-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-red-700">
                IN ACTIVE DEVELOPMENT
              </span>
              <h3 className="mt-4 text-[1.2rem] font-bold text-slate-950">
                Native Apps &amp; File Vaults
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.9rem] text-slate-600">
                <li>◐ Native Windows, macOS &amp; Linux desktop apps</li>
                <li>◐ iOS &amp; Android apps with push notifications</li>
                <li>◐ Department file vaults with folder permissions</li>
                <li>◐ Central IT screen overview &amp; logout dashboard</li>
                <li>◐ Hardware camera &amp; headset auto-switching</li>
              </ul>
            </div>

            <div className="rounded-[18px] border border-slate-200 bg-white p-7 shadow-xs">
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 font-mono text-[0.7rem] font-bold text-slate-700">
                UPCOMING ROADMAP
              </span>
              <h3 className="mt-4 text-[1.2rem] font-bold text-slate-950">
                Smarter Workflows &amp; Partners
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.9rem] text-slate-600">
                <li>◌ Automatic meeting recaps &amp; action lists</li>
                <li>◌ No-code channel approval forms (time-off, IT)</li>
                <li>◌ Protected Partner Channels for external clients</li>
                <li>◌ Department onboarding checklists</li>
                <li>◌ Scheduled company broadcasts &amp; shift handoffs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Organization FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1260px] gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="eyebrow-line text-emerald-600">03 // Organization FAQ</span>
            <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
              Common Questions.
            </h2>
            <p className="mt-3 text-[0.98rem] text-slate-600">
              Isolation, guest video access, remote help safety, and workspace locking.
            </p>
          </div>
          <FaqAccordion items={ORG_FAQS} />
        </div>
      </section>
    </main>
  );
}
