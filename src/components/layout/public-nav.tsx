"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  LayoutGrid,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const SERVICES_MEGA = [
  {
    href: "/services#product-engineering",
    title: "Product & MVP Engineering",
    desc: "Next.js, TypeScript, React, Node.js & mobile launches built for speed and clarity.",
    icon: Code2,
  },
  {
    href: "/services#saas",
    title: "Multi-Tenant SaaS Platforms",
    desc: "Workspace isolation, RBAC permission boundaries, billing flows & audit logs.",
    icon: LayoutGrid,
  },
  {
    href: "/services#ai",
    title: "Applied AI, RAG & Agents",
    desc: "Citation-backed enterprise search, custom copilots & bounded automation.",
    icon: Cpu,
  },
  {
    href: "/services#cloud",
    title: "Cloud, DevOps & Telemetry",
    desc: "Docker, Kubernetes, programmable DNS automation, uptime probes & CI/CD.",
    icon: Cloud,
  },
  {
    href: "/services#realtime",
    title: "Real-Time & E2EE Architecture",
    desc: "WebSockets, P2P WebRTC video/audio, co-editing & device-side encryption.",
    icon: ShieldCheck,
  },
  {
    href: "/services#squads",
    title: "Dedicated Squads & QA",
    desc: "Senior engineering squads under NDA with Playwright testing & 100% IP transfer.",
    icon: Users,
  },
];

const PRODUCTS_MEGA = [
  {
    href: "/products#indichat",
    title: "IndiChat Messaging & Calling",
    desc: "v1.0 E2EE Liquid Glass chats, Moments, Circles, WebRTC calls & ₹ Pay across 6+ OS.",
    icon: MessageSquareText,
    tone: "emerald",
  },
  {
    href: "/products#server-heartbeat",
    title: "ServerHeartbeat",
    desc: "Self-hosted HTTP/TCP/SSL & /health probes, DNS zone APIs & cron watchdogs.",
    icon: Activity,
    tone: "sky",
  },
  {
    href: "/products#git-sql",
    title: "GitSQL",
    desc: "GitHub-backed relational SQL databases with PostgreSQL Wire :5432/:6432 & RBAC.",
    icon: Database,
    tone: "emerald",
  },
] as const;

export function PublicNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<"services" | "products" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setMega(null);
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          "sticky top-0 z-50 h-[72px] w-full transition-all duration-200",
          scrolled
            ? "border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-[0_1px_2px_rgba(9,13,22,0.04)] dark:border-white/10 dark:bg-[#07090f]/90"
            : "border-b border-slate-200/60 bg-white/95 backdrop-blur-sm dark:border-white/10 dark:bg-[#07090f]/95"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between px-6">
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center gap-2.5 text-[1.08rem] font-bold tracking-[-0.03em] text-slate-950 dark:text-white"
            aria-label="InnoDareDevil Home"
          >
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-gradient-to-br from-indigo-600 to-violet-600 font-mono text-[0.78rem] font-bold tracking-tight text-white shadow-sm">
              ID
            </span>
            <span>
              Inno<span className="text-indigo-600 dark:text-indigo-400">Dare</span><span className="text-red-600 dark:text-red-400">Devil</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            <div className="flex items-center">
              <Link
                href="/services"
                onClick={closeAll}
                className={cn(
                  "rounded-l-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                  pathname === "/services"
                    ? "bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                )}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setMega((m) => (m === "services" ? null : "services"))}
                aria-expanded={mega === "services"}
                aria-label="Toggle Services menu"
                className={cn(
                  "rounded-r-lg px-1.5 py-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white",
                  mega === "services" && "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    mega === "services" && "rotate-180"
                  )}
                />
              </button>
            </div>

            <div className="flex items-center">
              <Link
                href="/products"
                onClick={closeAll}
                className={cn(
                  "rounded-l-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                  pathname === "/products"
                    ? "bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                )}
              >
                Products
              </Link>
              <button
                type="button"
                onClick={() => setMega((m) => (m === "products" ? null : "products"))}
                aria-expanded={mega === "products"}
                aria-label="Toggle Products menu"
                className={cn(
                  "rounded-r-lg px-1.5 py-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white",
                  mega === "products" && "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    mega === "products" && "rotate-180"
                  )}
                />
              </button>
            </div>

            <Link
              href="/indichat-organization"
              onClick={closeAll}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.86rem] font-semibold transition-all",
                pathname === "/indichat-organization"
                  ? "border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "border-emerald-200 bg-emerald-50/70 text-emerald-700 hover:bg-emerald-100/80 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
              )}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              IndiChat Org
            </Link>

            <Link
              href="/work"
              onClick={closeAll}
              className={cn(
                "rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                pathname === "/work"
                  ? "bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              Work
            </Link>
            <Link
              href="/about"
              onClick={closeAll}
              className={cn(
                "rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                pathname === "/about"
                  ? "bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              About
            </Link>
            <Link
              href="/insights"
              onClick={closeAll}
              className={cn(
                "rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                pathname === "/insights"
                  ? "bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-500/15 dark:text-indigo-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              Insights
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/contact"
              onClick={closeAll}
              className="hidden h-9 items-center rounded-[10px] bg-indigo-600 px-4 text-[0.86rem] font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:-translate-y-0.5 sm:inline-flex"
            >
              Start a Project →
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 dark:border-white/15 dark:text-slate-200 lg:hidden"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mega Backdrop & Drawers */}
      <AnimatePresence>
        {mega && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMega(null)}
              className="fixed inset-0 top-[72px] z-40 bg-slate-950/30 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              role="region"
              aria-label={mega === "services" ? "Services Menu" : "Products Menu"}
              className="fixed left-0 right-0 top-[72px] z-50 border-b border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0d111a]"
            >
              {mega === "services" ? (
                <>
                  <div className="mx-auto max-w-[1260px] px-6 py-7">
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                      {SERVICES_MEGA.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setMega(null)}
                            className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/50 dark:hover:bg-indigo-500/10"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h4 className="text-[0.92rem] font-bold text-slate-950 dark:text-white">
                                {item.title}
                              </h4>
                              <p className="mt-1 text-[0.8rem] leading-snug text-slate-600 dark:text-slate-400">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                  <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 dark:border-white/10 dark:bg-[#07090f]">
                    <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-2 text-[0.84rem]">
                      <span className="text-slate-600 dark:text-slate-400">
                        <strong className="text-slate-950 dark:text-white">Engineering Services First</strong> —
                        Custom client builds backed by NDA &amp; full source ownership.
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setMega(null)}
                        className="font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Explore Full Services Page →
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="mx-auto max-w-[1260px] px-6 py-7">
                    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
                      <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-[#0b111c] p-6 text-white">
                        <div>
                          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 font-mono text-[0.7rem] font-semibold text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Flagship Highlight // indichat.info/organization
                          </span>
                          <h3 className="mt-4 text-[1.4rem] font-bold">
                            IndiChat for Organization
                          </h3>
                          <p className="mt-2 text-[0.88rem] leading-relaxed text-slate-300">
                            One private E2EE app unifying Channels &amp; Huddles, Browser Video
                            Meetings, Live Docs &amp; Kanban Boards, and Consent-First 12-Digit
                            Remote Help.
                          </p>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <Link
                            href="/indichat-organization"
                            onClick={() => setMega(null)}
                            className="inline-flex h-9 items-center rounded-lg bg-emerald-600 px-4 text-[0.84rem] font-semibold text-white transition hover:bg-emerald-500"
                          >
                            Open Spotlight Page →
                          </Link>
                          <a
                            href="https://www.indichat.info/organization"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center rounded-lg border border-white/20 bg-white/5 px-4 text-[0.84rem] font-semibold text-white transition hover:bg-white/10"
                          >
                            Visit Live App ↗
                          </a>
                        </div>
                      </div>

                      <div className="grid gap-3">
                        {PRODUCTS_MEGA.map((p) => {
                          const Icon = p.icon;
                          return (
                            <Link
                              key={p.title}
                              href={p.href}
                              onClick={() => setMega(null)}
                              className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/30 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
                            >
                              <div
                                className={cn(
                                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                                  p.tone === "sky"
                                    ? "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300"
                                    : "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="text-[0.92rem] font-bold text-slate-950 dark:text-white">
                                  {p.title}
                                </h4>
                                <p className="mt-1 text-[0.8rem] leading-snug text-slate-600 dark:text-slate-400">
                                  {p.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 dark:border-white/10 dark:bg-[#07090f]">
                    <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-2 text-[0.84rem]">
                      <span className="text-slate-600 dark:text-slate-400">
                        <strong className="text-slate-950 dark:text-white">Proof of Craft</strong> — All four
                        platforms engineered &amp; operated in-house by InnoDareDevil.
                      </span>
                      <Link
                        href="/products"
                        onClick={() => setMega(null)}
                        className="font-bold text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        Browse Product Catalog →
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-x-0 top-[72px] z-50 border-b border-slate-200 bg-white px-6 py-5 text-slate-950 shadow-xl dark:border-white/10 dark:bg-[#0d111a] dark:text-white lg:hidden"
          >
            <div className="grid gap-2.5">
              <Link href="/" onClick={closeAll} className="border-b border-slate-200 py-2.5 font-semibold dark:border-white/10">
                Home
              </Link>
              <Link href="/services" onClick={closeAll} className="border-b border-slate-200 py-2.5 font-semibold dark:border-white/10">
                Services
              </Link>
              <Link
                href="/indichat-organization"
                onClick={closeAll}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-600 px-4 font-semibold text-white"
              >
                Highlight: IndiChat Organization →
              </Link>
              <Link href="/products" onClick={closeAll} className="border-b border-slate-200 py-2.5 font-semibold dark:border-white/10">
                All Products (IndiChat, ServerHeartbeat, GitSQL)
              </Link>
              <Link href="/work" onClick={closeAll} className="border-b border-slate-200 py-2.5 font-semibold dark:border-white/10">
                Work &amp; Architecture
              </Link>
              <Link href="/about" onClick={closeAll} className="border-b border-slate-200 py-2.5 font-semibold dark:border-white/10">
                About Company
              </Link>
              <Link href="/insights" onClick={closeAll} className="border-b border-slate-200 py-2.5 font-semibold dark:border-white/10">
                Engineering Insights
              </Link>
              <Link
                href="/contact"
                onClick={closeAll}
                className="mt-1 inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 px-4 font-semibold text-white"
              >
                Start a Project →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
