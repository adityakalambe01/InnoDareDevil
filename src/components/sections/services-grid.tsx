"use client";

import { useState } from "react";
import { Cloud, Code2, Cpu, LayoutGrid, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ServiceFilter = "all" | "product" | "ai" | "infra";

const TRACKS = [
  {
    id: "product-engineering",
    tags: ["product"] as ServiceFilter[],
    badge: "01 · Product & MVP",
    title: "Product & MVP Engineering",
    desc: "Go from clickable architecture validation to production web and mobile apps built on maintainable TypeScript foundations.",
    boxTitle: "Deliverables",
    boxText: "Next.js App Router · React / Angular · Flutter / React Native · Zod APIs",
    chips: ["Next.js 16", "TypeScript", "Mobile"],
    icon: Code2,
    tone: "indigo",
  },
  {
    id: "saas",
    tags: ["product"] as ServiceFilter[],
    badge: "02 · Multi-Tenant",
    title: "Multi-Tenant SaaS Platforms",
    desc: "Build B2B workspaces with strict tenant isolation, role permissions, onboarding approval gates, and audit logging.",
    boxTitle: "Security Controls",
    boxText: "8-Tier RBAC · HTTP-Only Strict Cookies · MongoDB / PostgreSQL Wire",
    chips: ["RBAC", "MongoDB", "PostgreSQL"],
    icon: LayoutGrid,
    tone: "indigo",
  },
  {
    id: "ai",
    tags: ["ai"] as ServiceFilter[],
    badge: "03 · Applied AI",
    title: "Applied AI, RAG & Workflow Agents",
    desc: "Ship useful AI workflows over your internal knowledge base—with citation tracking, structured schemas, and cost guardrails.",
    boxTitle: "Models & Orchestration",
    boxText: "OpenAI · Anthropic Claude · Gemini · LangChain · Vector Search",
    chips: ["RAG", "Copilots", "Automation"],
    icon: Cpu,
    tone: "indigo",
  },
  {
    id: "cloud",
    tags: ["infra"] as ServiceFilter[],
    badge: "04 · Cloud & Telemetry",
    title: "Cloud, DevOps & Observability",
    desc: "Automate containerized infrastructure, multi-region probes, DNS zone synchronization, and Prometheus alerting.",
    boxTitle: "Deployment Options",
    boxText: "Vercel & Atlas · Docker Compose · Kubernetes · Air-Gapped On-Prem",
    chips: ["Docker/K8s", "Cloudflare", "Prometheus"],
    icon: Cloud,
    tone: "sky",
  },
  {
    id: "realtime",
    tags: ["infra"] as ServiceFilter[],
    badge: "05 · Real-Time",
    title: "Real-Time & Privacy Engineering",
    desc: "Engineer WebRTC video/audio hubs, collaborative docs, presence indicators, and end-to-end encrypted messaging.",
    boxTitle: "Proven Live In",
    boxText: "IndiChat & IndiChat for Organization across Desktop, Mobile & Web",
    chips: ["WebRTC", "E2EE", "Electron"],
    icon: ShieldCheck,
    tone: "emerald",
  },
  {
    id: "squads",
    tags: ["product", "infra"] as ServiceFilter[],
    badge: "06 · Teams & QA",
    title: "Dedicated Engineering Squads & QA",
    desc: "Add senior product engineers, automated Playwright/Vitest verification, and OWASP hardening directly to your roadmap.",
    boxTitle: "Quality Gates",
    boxText: "Strict TypeScript · Playwright E2E · Vitest · 100% Client IP",
    chips: ["Playwright", "Vitest", "OWASP"],
    icon: Users,
    tone: "indigo",
  },
];

export interface PublicServiceItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  categoryName?: string;
  technologies?: string[];
  sortOrder: number;
}

export function ServicesGrid({ dbServices }: { dbServices?: PublicServiceItem[] }) {
  const [filter, setFilter] = useState<ServiceFilter>("all");

  if (dbServices && dbServices.length > 0) {
    return (
      <div>
        <div>
          <span className="eyebrow-line">02 // Practice Areas</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white md:text-[2.5rem]">
            Engineering Services.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {dbServices.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-7 shadow-xs dark:border-red-500/20 dark:bg-[#0b0408]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    {String(idx + 1).padStart(2, "0")} · {svc.categoryName || "Engineering"}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.28rem] font-bold text-slate-950 dark:text-white">{svc.title}</h3>
                <p className="mt-2 text-[0.93rem] text-slate-600 dark:text-slate-400">{svc.summary}</p>
              </div>
              {svc.technologies && svc.technologies.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {svc.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[0.72rem] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    );
  }

  const visible = TRACKS.filter((t) => filter === "all" || t.tags.includes(filter));

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow-line">02 // Practice Areas</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white md:text-[2.5rem]">
            Six Core Engineering Tracks.
          </h2>
        </div>
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-red-500/20 dark:bg-[#0b0408]"
          role="tablist"
          aria-label="Filter Services"
        >
          {[
            ["all", "All Practices (6)"],
            ["product", "Product & SaaS"],
            ["ai", "Applied AI"],
            ["infra", "Cloud, E2EE & QA"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id as ServiceFilter)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[0.84rem] font-semibold transition",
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

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {visible.map((item) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.id}
              id={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-7 shadow-xs dark:border-red-500/20 dark:bg-[#0b0408]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
                      item.tone === "sky"
                        ? "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300"
                        : item.tone === "emerald"
                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 font-mono text-[0.7rem] font-semibold",
                      item.tone === "emerald"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : item.tone === "sky"
                        ? "bg-slate-100 text-slate-700 dark:bg-sky-500/15 dark:text-sky-300"
                        : "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    )}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.28rem] font-bold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-[0.93rem] text-slate-600 dark:text-slate-400">{item.desc}</p>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[0.82rem] dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-semibold text-slate-950 dark:text-white">{item.boxTitle}</div>
                  <div className="mt-1 font-mono text-[0.76rem] text-slate-600 dark:text-slate-400">
                    {item.boxText}
                  </div>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[0.72rem] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
