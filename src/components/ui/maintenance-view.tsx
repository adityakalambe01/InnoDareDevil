import Link from "next/link";
import { Clock, Mail, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LuciferLogoMark, LuciferWordmark } from "@/components/ui/lucifer-brand";
import { LuciferEmblem } from "@/components/ui/lucifer-emblem";

export function MaintenanceView({
  message = "We are performing scheduled infrastructure upgrades to keep InnoDareDevil fast, secure, and reliable. Thank you for your patience.",
  eta = "",
  isPreview = false,
}: {
  message?: string;
  eta?: string;
  isPreview?: boolean;
}) {
  return (
    <main
      role="main"
      className="lucifer-hero-glow relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white px-6 py-8 text-slate-950 transition-colors duration-200 dark:bg-[#050205] dark:text-zinc-50"
    >
      {/* Subtle Atmospheric Devil Sigil Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 text-red-500/[0.06] sm:h-[28rem] sm:w-[28rem]"
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
        <polygon
          points="100,180 38,58 176,128 24,128 162,58"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-[1.08rem] font-bold tracking-[-0.03em]">
          <LuciferLogoMark />
          <LuciferWordmark />
        </div>

        <div className="flex items-center gap-3">
          {isPreview && (
            <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300">
              Preview Mode
            </span>
          )}
          <ThemeToggle />
        </div>
      </header>

      {/* Center Maintenance Card */}
      <section className="relative z-10 mx-auto my-12 w-full max-w-[740px]">
        <div className="lucifer-panel rounded-[26px] border border-red-200 bg-white/90 p-8 shadow-[0_24px_60px_-20px_rgba(220,38,38,0.18)] backdrop-blur-md dark:border-red-500/30 dark:bg-[#0b0408]/95 dark:shadow-[0_0_50px_rgba(220,38,38,0.22)] sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-red-50 px-3.5 py-1 font-mono text-[0.72rem] font-bold uppercase tracking-wider text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300">
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse dark:bg-orange-400" />
              Scheduled Maintenance
            </span>

            {eta && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/60 px-3 py-1 font-mono text-[0.72rem] font-semibold text-slate-700 dark:border-red-500/25 dark:bg-[#14070d] dark:text-zinc-300">
                <Clock className="h-3.5 w-3.5 text-red-600 dark:text-orange-400" />
                ETA: {eta}
              </span>
            )}
          </div>

          <div className="mt-7 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <LuciferEmblem size="md" showEmbers className="shrink-0" />
            <div>
              <h1 className="text-[2rem] font-extrabold leading-[1.12] tracking-[-0.04em] text-slate-950 dark:text-white sm:text-[2.6rem]">
                We&apos;ll be right back.
              </h1>
              <p className="mt-4 text-[1.02rem] leading-[1.7] text-slate-600 dark:text-slate-300">
                {message}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-red-200/70 bg-red-50/40 p-4 dark:border-red-500/20 dark:bg-[#14070d]/90">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Public Web
                </span>
                <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              </div>
              <div className="mt-1.5 text-[0.88rem] font-bold text-slate-950 dark:text-white">
                Upgrading
              </div>
              <p className="mt-0.5 text-[0.76rem] text-slate-600 dark:text-zinc-400">
                Rolling deployment in progress
              </p>
            </div>

            <div className="rounded-2xl border border-red-200/70 bg-red-50/40 p-4 dark:border-red-500/20 dark:bg-[#14070d]/90">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Live Platforms
                </span>
                <span className="h-2 w-2 rounded-full bg-red-500" />
              </div>
              <div className="mt-1.5 text-[0.88rem] font-bold text-slate-950 dark:text-white">
                IndiChat &amp; GitSQL
              </div>
              <p className="mt-0.5 text-[0.76rem] text-slate-600 dark:text-zinc-400">
                Operating on isolated clusters
              </p>
            </div>

            <div className="rounded-2xl border border-red-200/70 bg-red-50/40 p-4 dark:border-red-500/20 dark:bg-[#14070d]/90">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Data &amp; Security
                </span>
                <ShieldCheck className="h-3.5 w-3.5 text-red-600 dark:text-orange-400" />
              </div>
              <div className="mt-1.5 text-[0.88rem] font-bold text-slate-950 dark:text-white">
                Protected
              </div>
              <p className="mt-0.5 text-[0.76rem] text-slate-600 dark:text-zinc-400">
                Zero data loss during cutover
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-red-200/70 pt-6 dark:border-red-500/20">
            <a
              href="mailto:hello@innodaredevil.com"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-red-700 via-red-600 to-orange-600 px-4 text-[0.86rem] font-semibold text-white shadow-[0_0_20px_rgba(220,38,38,0.35)] transition hover:from-red-600 hover:to-orange-500"
            >
              <Mail className="h-4 w-4" />
              Contact Engineering Support
            </a>

            <div className="flex flex-wrap items-center gap-4 text-[0.84rem]">
              {isPreview && (
                <Link
                  href="/"
                  className="font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  ← Back to site
                </Link>
              )}
              <Link
                href="/admin/login"
                className="font-mono text-[0.78rem] font-semibold text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"
              >
                Admin Sign In →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-3 text-[0.8rem] text-slate-500 dark:text-slate-400">
        <span>© 2026 InnoDareDevil · Dare to Innovate. Build Beyond.</span>
        <span className="font-mono text-[0.74rem]">HTTP 503 // MAINTENANCE_WINDOW</span>
      </footer>
    </main>
  );
}
