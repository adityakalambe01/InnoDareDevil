import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Layers, ShieldCheck, Zap } from "lucide-react";
import { FaqAccordion } from "@/components/sections/faq-accordion";

export const metadata: Metadata = {
  title: "About InnoDareDevil",
  description:
    "Learn about InnoDareDevil, our engineering principles, why operating our own live products strengthens client engineering, and frequently asked questions.",
};

const CHARTER = [
  {
    icon: Layers,
    tone: "indigo",
    title: "Builders Who Operate Real Products",
    desc: "Running IndiChat for Organization, IndiChat, ServerHeartbeat, and GitSQL keeps our engineering grounded in real uptime, latency, and privacy constraints.",
  },
  {
    icon: ShieldCheck,
    tone: "emerald",
    title: "Zero Shortcuts at Trust Boundaries",
    desc: "From device-side E2EE locking and 12-digit consent gates to Zod validation, 8-tier RBAC, and SHA-256 audit chains, security starts on day one.",
  },
  {
    icon: Zap,
    tone: "sky",
    title: "Deterministic & AI-Ready Architecture",
    desc: "We deploy AI where it adds measurable leverage (RAG, copilots, automation) and enforce deterministic execution where auditability is mandatory.",
  },
  {
    icon: FileText,
    tone: "indigo",
    title: "NDA & 100% Source Ownership",
    desc: "No proprietary agency lock-in. Clients own every repository, database schema, deployment script, and cloud asset from kickoff.",
  },
];

const ABOUT_FAQS = [
  {
    q: "What services does InnoDareDevil prioritize?",
    a: "We focus on custom web and mobile product engineering, multi-tenant SaaS platforms, applied AI/RAG systems, cloud/DevOps telemetry, real-time E2EE apps, and dedicated full-stack squads.",
  },
  {
    q: "Who owns custom code, schemas, and IP?",
    a: "Clients retain 100% ownership of all custom source code, repositories, designs, database schemas, and cloud assets, protected under mutual NDA from discovery.",
  },
  {
    q: "How do your four live products relate to client work?",
    a: "IndiChat for Organization, IndiChat, ServerHeartbeat, and GitSQL are engineered and operated in-house by InnoDareDevil, demonstrating our real-world capability across E2EE, WebRTC, telemetry, and Git-backed SQL systems.",
  },
  {
    q: "How does IndiChat for Organization label live vs. upcoming features?",
    a: "Channels, huddles, browser video meetings with waiting rooms & captions, live shared docs/boards, and 12-digit remote help are live on Web today. Native desktop/mobile org apps and file vaults are in active development, while meeting recaps and no-code approvals sit on the upcoming roadmap.",
  },
];

export default function AboutPage() {
  return (
    <main id="top" className="flex-1">
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-950">Home</Link>
            <span>/</span>
            <span className="text-slate-900">About</span>
          </nav>
          <span className="eyebrow-line">01 // Company Philosophy</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            Dare to Innovate.
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
              Build Beyond.
            </span>
          </h1>
          <p className="mt-4 max-w-[680px] text-[1.05rem] text-slate-600">
            InnoDareDevil helps startups, entrepreneurs, and enterprises transform ambitious ideas
            into scalable software—guided by the practical craft of running our own live products.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <span className="eyebrow-line">02 // Engineering Charter</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
            How We Think About Software.
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {CHARTER.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-[18px] border border-slate-200 bg-white p-7 shadow-xs"
                >
                  <div
                    className={
                      c.tone === "emerald"
                        ? "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"
                        : c.tone === "sky"
                        ? "flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600"
                        : "flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600"
                    }
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[1.18rem] font-bold text-slate-950">{c.title}</h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-slate-600">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-[1260px] gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="eyebrow-line">03 // FAQ</span>
            <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
              Frequently Asked Questions.
            </h2>
            <p className="mt-3 text-[0.98rem] text-slate-600">
              Answers on our custom engineering model, IP ownership, and live product portfolio.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex h-10 items-center rounded-[10px] bg-red-600 px-5 text-[0.88rem] font-semibold text-white hover:bg-red-500"
            >
              Ask a Question →
            </Link>
          </div>
          <FaqAccordion items={ABOUT_FAQS} />
        </div>
      </section>

      <section id="careers" className="bg-[#050205] py-16 text-white">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-6 px-6">
          <div>
            <span className="eyebrow-line eyebrow-line-dark">04 // Careers</span>
            <h2 className="mt-3 text-[1.9rem] font-extrabold md:text-[2.3rem]">
              Open Roles Publish Dynamically.
            </h2>
            <p className="mt-2 max-w-[600px] text-slate-400">
              Active software, AI, and product opportunities publish directly via MongoDB to
              <code className="mx-1 font-mono text-red-300">/careers</code> when hiring opens.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-[11px] border border-white/20 bg-white/5 px-6 text-[0.92rem] font-semibold text-white hover:bg-white/10"
          >
            Reach Out →
          </Link>
        </div>
      </section>
    </main>
  );
}
