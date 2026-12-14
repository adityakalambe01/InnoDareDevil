"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "comms" | "infra";

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: "all", label: "All Products (4)" },
  { id: "comms", label: "Messaging & Teams" },
  { id: "infra", label: "DevOps & Databases" },
];

export function ProductsCatalog() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const show = (tag: "comms" | "infra") => filter === "all" || filter === tag;

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="eyebrow-line text-emerald-600">02 // Product Directory</span>
          <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.5rem]">
            All Four Live Products.
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          role="tablist"
          aria-label="Filter Products"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[0.84rem] font-semibold transition",
                filter === f.id
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {show("comms") && (
          <motion.article
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-7 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  FLAGSHIP · LIVE ON WEB
                </span>
                <span className="font-mono text-[0.72rem] text-emerald-700">
                  indichat.info/organization
                </span>
              </div>
              <h3 className="mt-4 text-[1.4rem] font-bold text-slate-950">
                IndiChat for Organization
              </h3>
              <p className="mt-2.5 text-[0.93rem] text-slate-600">
                5-in-1 private team workspace consolidating Channels &amp; Huddles, Browser Video
                Meetings, Shared Docs &amp; Kanban Boards, and Consent-First 12-Digit Screen Help.
              </p>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-[0.78rem]">
                <div className="flex justify-between">
                  <span className="text-slate-600">session_code</span>
                  <span className="font-bold text-emerald-600">482 · 910 · 734 · 205</span>
                </div>
                <div className="mt-1.5 text-slate-500">
                  Work/Personal isolation · Zero ads · 1-tap exit
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/indichat-organization"
                className="inline-flex h-9 items-center rounded-lg bg-emerald-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-emerald-700"
              >
                Inspect Flagship Page →
              </Link>
              <a
                href="https://www.indichat.info/organization"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
              >
                Live URL ↗
              </a>
            </div>
          </motion.article>
        )}

        {show("comms") && (
          <motion.article
            id="indichat"
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-7 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-emerald-700">
                  v1.0 RELEASED · FREE PERSONAL
                </span>
                <span className="font-mono text-[0.72rem] text-cyan-700">indichat.info</span>
              </div>
              <h3 className="mt-4 text-[1.4rem] font-bold text-slate-950">IndiChat</h3>
              <p className="mt-2.5 text-[0.93rem] text-slate-600">
                Private real-time messaging &amp; calling with Liquid Glass UI, Sent/Delivered/Read
                ticks, P2P WebRTC HD calls, 24h Moments, Circles, IndiChat ₹ Pay, biometric
                passkeys, and 60-digit safety checks across 6+ OS.
              </p>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-[0.78rem]">
                <div className="flex justify-between">
                  <span className="text-slate-600">delivery.status</span>
                  <span className="font-bold text-cyan-700">✓✓ READ · ₹1,250 PAY</span>
                </div>
                <div className="mt-1.5 text-slate-500">
                  Win · macOS · Linux · Android · iOS Eval · Web
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="https://www.indichat.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-indigo-700"
              >
                Visit IndiChat ↗
              </a>
              <a
                href="https://www.indichat.info/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
              >
                Interactive Demo ↗
              </a>
            </div>
          </motion.article>
        )}

        {show("infra") && (
          <motion.article
            id="server-heartbeat"
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-7 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-indigo-700">
                  LIVE · SELF-HOSTED HUB
                </span>
                <span className="font-mono text-[0.72rem] text-sky-700">
                  server-heartbeat.innodaredevil.com
                </span>
              </div>
              <h3 className="mt-4 text-[1.4rem] font-bold text-slate-950">ServerHeartbeat</h3>
              <p className="mt-2.5 text-[0.93rem] text-slate-600">
                Self-hosted monitoring, DNS &amp; cron hub: HTTP(S)/TCP/SSL &amp; JSON /health
                probes, multi-resolver DNS propagation &amp; Cloudflare/DO/Porkbun zone control,
                Dead-Man&apos;s Switch /hb/&lt;token&gt;, Docker metrics, HMAC auto-remediation, and
                mobile OTA.
              </p>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-[0.78rem]">
                <div className="flex justify-between">
                  <span className="text-slate-600">api.health</span>
                  <span className="font-bold text-sky-700">200 OK · 38.4 ms</span>
                </div>
                <svg width="100%" height="24" viewBox="0 0 220 24" className="mt-1.5" aria-hidden="true">
                  <polyline
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2"
                    points="0,18 35,14 70,15 105,8 140,12 175,6 220,9"
                  />
                </svg>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="https://server-heartbeat.innodaredevil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-indigo-700"
              >
                Visit ServerHeartbeat ↗
              </a>
              <a
                href="https://server-heartbeat.innodaredevil.com/status"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
              >
                Status Page Demo ↗
              </a>
            </div>
          </motion.article>
        )}

        {show("infra") && (
          <motion.article
            id="git-sql"
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-7 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-[0.7rem] font-bold text-emerald-700">
                  LIVE · WIRE v3.0
                </span>
                <span className="font-mono text-[0.72rem] text-emerald-700">
                  git-sql.innodaredevil.com
                </span>
              </div>
              <h3 className="mt-4 text-[1.4rem] font-bold text-slate-950">GitSQL</h3>
              <p className="mt-2.5 text-[0.93rem] text-slate-600">
                Relational SQL databases stored inside your own GitHub repositories—PostgreSQL Wire
                v3.0 (:5432/:6432), full SQL (JOIN/CTE/MERGE) with 0 external AI dependencies,
                branch PR diffs, 8-tier RBAC, SHA-256 audit chain, and official Node/Python/Go SDKs.
              </p>
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-[0.78rem]">
                <div className="font-semibold text-emerald-700">
                  PR #1 feat/multi-currency → main
                </div>
                <div className="mt-1 text-slate-500">
                  1.42 ms JOIN · SHA-256 Audit · Wire :5432
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="https://git-sql.innodaredevil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-[0.84rem] font-semibold text-white hover:bg-indigo-700"
              >
                Visit GitSQL ↗
              </a>
              <a
                href="#gitsql-pricing"
                className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
              >
                Workspace Plans ↓
              </a>
            </div>
          </motion.article>
        )}
      </div>
    </div>
  );
}
