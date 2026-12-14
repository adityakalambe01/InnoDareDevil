"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type InsightTag = "all" | "privacy" | "infra" | "web";

interface InsightNote {
  tag: Exclude<InsightTag, "all">;
  badge: string;
  sub: string;
  gradient: string;
  pillColor: string;
  subColor: string;
  title: string;
  excerpt: string;
  modalTag: string;
  modalBody: string;
  secondaryHref: string;
  secondaryLabel: string;
  external?: boolean;
  primaryEmerald?: boolean;
}

const NOTES: InsightNote[] = [
  {
    tag: "privacy",
    badge: "INDICHAT ORGANIZATION",
    sub: "Architecture Note · 5-in-1 E2EE",
    gradient: "linear-gradient(135deg, #051814, #0d3b2e)",
    pillColor: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    subColor: "text-emerald-200",
    title: "Eliminating Tool Sprawl: Designing a 5-in-1 E2EE Team Suite",
    excerpt:
      "How combining channels, 1-click huddles, browser video meetings with waiting rooms, co-edited Kanban docs, and 12-digit consent-first IT help cuts context switching without sacrificing strict company privacy.",
    modalTag: "INDICHAT ORGANIZATION // ARCHITECTURE NOTE",
    modalBody:
      "Modern companies routinely pay for five disconnected apps across team messaging, quick drop-in audio, video conferencing, shared docs/Kanban boards, and remote IT screen-sharing. IndiChat for Organization unifies all five inside a single private workspace while strictly isolating work channels from personal contacts. Browser-joinable guest meetings run through host-controlled Waiting Rooms, and remote IT assistance uses ephemeral 12-digit session codes requiring explicit employee Approve consent and 1-tap disconnect.",
    secondaryHref: "/indichat-organization",
    secondaryLabel: "Suite Page →",
    primaryEmerald: true,
  },
  {
    tag: "infra",
    badge: "GITSQL · DATA INFRA",
    sub: "PostgreSQL Wire v3.0 · GitHub Storage",
    gradient: "linear-gradient(135deg, #071614, #0f362c)",
    pillColor: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    subColor: "text-emerald-200",
    title: "Branching Relational Schemas in GitHub Without Vendor Lock-In",
    excerpt:
      "Inside deterministic SQL execution with zero external AI dependencies, PostgreSQL Wire v3.0 (:5432/:6432), three-way schema PR conflict detection, and SHA-256 tamper-evident audit chains.",
    modalTag: "GITSQL // DATABASE ARCHITECTURE",
    modalBody:
      "GitSQL stores relational schemas, partitioned JSON table pages, and B-tree indexes directly inside GitHub repositories owned by the customer while exposing standard PostgreSQL Wire v3.0 (:5432 direct / :6432 pooled) for psql, Prisma, Drizzle, and official Node/Python/Go SDKs. Regulated engineering teams gain branch PR schema diffs, 8-tier RBAC, a chained SHA-256 audit log, and air-gapped on-premise deployment with 0 external AI dependencies.",
    secondaryHref: "https://git-sql.innodaredevil.com/",
    secondaryLabel: "Visit GitSQL ↗",
    external: true,
  },
  {
    tag: "infra",
    badge: "SERVERHEARTBEAT · TELEMETRY",
    sub: "Probes · DNS Zones · Cron Watchdogs",
    gradient: "linear-gradient(135deg, #091320, #0c2f4d)",
    pillColor: "border-sky-400/30 bg-sky-500/15 text-sky-300",
    subColor: "text-sky-200",
    title: "Unifying Deep Probes, DNS Zone Control & Dead-Man's Switches",
    excerpt:
      "Why modern self-hosted uptime requires HTTP/TCP/SSL assertions, nested /health JSON checks, multi-resolver DNS propagation drift detection, and cron watchdogs behind one audit ledger.",
    modalTag: "SERVERHEARTBEAT // OBSERVABILITY",
    modalBody:
      "Traditional uptime monitors miss silent cron failures and broken DNS zone edits. ServerHeartbeat combines HTTP(S)/TCP/SSL and structured /health JSON checks with side-by-side multi-resolver DNS queries (Cloudflare, Google, Quad9, OpenDNS), direct zone management APIs (Cloudflare, DigitalOcean, Porkbun), /hb/<token> Dead-Man's Switch cron watchdogs, Docker/host probes, signed HMAC auto-remediation webhooks, and self-hosted iOS/APK OTA updates.",
    secondaryHref: "https://server-heartbeat.innodaredevil.com/",
    secondaryLabel: "Visit Hub ↗",
    external: true,
  },
  {
    tag: "web",
    badge: "NEXT.JS + MONGODB · SECURITY",
    sub: "Trust Boundaries · RBAC · Rate Limits",
    gradient: "linear-gradient(135deg, #11111e, #241b57)",
    pillColor: "border-indigo-400/30 bg-indigo-500/15 text-indigo-200",
    subColor: "text-indigo-200",
    title: "Enforcing Server-Side Trust Boundaries in CMS & SaaS Backends",
    excerpt:
      "Patterns for strict Zod boundary validation, persistent MongoDB rate limiting, SHA-256 hashed HTTP-only sessions, and origin checks across public forms and admin APIs.",
    modalTag: "NEXT.JS + MONGODB // SECURITY",
    modalBody:
      "UI validation improves usability, never security. Across InnoDareDevil's Next.js + MongoDB backends, every mutation enforces explicit same-origin checks, bounded body parsing, strict Zod schema validation, persistent MongoDB throttling for login and public intake forms, and SHA-256 hashed opaque session tokens stored in HTTP-only SameSite=Strict cookies with granular server-side permission checks on every route.",
    secondaryHref: "/services#saas",
    secondaryLabel: "SaaS Engineering →",
  },
];

export function InsightsGrid() {
  const [filter, setFilter] = useState<InsightTag>("all");
  const [modalNote, setModalNote] = useState<InsightNote | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalNote(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visible = NOTES.filter((n) => filter === "all" || n.tag === filter);

  return (
    <>
      <div
        className="mb-8 inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-white/10 dark:bg-[#0d111a]"
        role="tablist"
        aria-label="Filter Insights"
      >
        {[
          ["all", "All Notes (4)"],
          ["privacy", "E2EE & Teams"],
          ["infra", "Data & Telemetry"],
          ["web", "Next.js & Security"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id as InsightTag)}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-[0.84rem] font-semibold transition",
              filter === id
                ? "bg-slate-950 text-white dark:bg-indigo-600 dark:text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {visible.map((note) => (
          <motion.article
            key={note.title}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#0d111a]"
          >
            <div>
              <div
                className="flex min-h-[128px] flex-col justify-between rounded-2xl p-5"
                style={{ background: note.gradient }}
              >
                <span
                  className={cn(
                    "self-start rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold",
                    note.pillColor
                  )}
                >
                  {note.badge}
                </span>
                <span className={cn("font-mono text-[0.74rem]", note.subColor)}>
                  {note.sub}
                </span>
              </div>
              <h2 className="mt-5 text-[1.32rem] font-bold leading-snug text-slate-950 dark:text-white">
                {note.title}
              </h2>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-slate-600 dark:text-slate-400">
                {note.excerpt}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setModalNote(note)}
                className={cn(
                  "inline-flex h-9 items-center rounded-lg px-4 text-[0.84rem] font-semibold text-white transition",
                  note.primaryEmerald
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-indigo-600 hover:bg-indigo-700"
                )}
              >
                Read Full Note →
              </button>
              {note.external ? (
                <a
                  href={note.secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                >
                  {note.secondaryLabel}
                </a>
              ) : (
                <Link
                  href={note.secondaryHref}
                  className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                >
                  {note.secondaryLabel}
                </Link>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {modalNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalNote(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="articleModalTitle"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[640px] rounded-[22px] border border-slate-200 bg-white p-7 shadow-2xl dark:border-white/10 dark:bg-[#0d111a]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow-line">{modalNote.modalTag}</span>
                <button
                  type="button"
                  onClick={() => setModalNote(null)}
                  className="inline-flex h-8 items-center rounded-lg border border-slate-300 px-3 text-[0.82rem] font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  Close ✕
                </button>
              </div>
              <h2 id="articleModalTitle" className="mt-4 text-[1.55rem] font-bold text-slate-950 dark:text-white">
                {modalNote.title}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.75] text-slate-600 dark:text-slate-300">
                {modalNote.modalBody}
              </p>
              <div className="mt-6 flex justify-end border-t border-slate-200 pt-4 dark:border-white/10">
                {modalNote.external ? (
                  <a
                    href={modalNote.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-indigo-700"
                  >
                    Explore Related Offering →
                  </a>
                ) : (
                  <Link
                    href={modalNote.secondaryHref}
                    className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-indigo-700"
                  >
                    Explore Related Offering →
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
