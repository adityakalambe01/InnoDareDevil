import Link from "next/link";
import { Clock, Mail, ShieldCheck, Wrench } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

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
      className="relative flex min-h-screen w-full flex-col justify-between bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(79,70,229,0.09),transparent_70%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-6 py-8 text-slate-950 transition-colors duration-200 dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(99,102,241,0.14),transparent_70%),linear-gradient(180deg,#07090f_0%,#0b101a_100%)] dark:text-slate-50"
    >
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-[1.08rem] font-bold tracking-[-0.03em]">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-gradient-to-br from-indigo-600 to-violet-600 font-mono text-[0.78rem] font-bold tracking-tight text-white shadow-sm">
            ID
          </span>
          <span>
            Inno<span className="text-indigo-600 dark:text-indigo-400">Dare</span>Devil
          </span>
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
      <section className="mx-auto my-12 w-full max-w-[740px]">
        <div className="rounded-[26px] border border-slate-200 bg-white/90 p-8 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-[#0d111a]/90 dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 font-mono text-[0.72rem] font-bold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              Scheduled Maintenance
            </span>

            {eta && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[0.72rem] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                ETA: {eta}
              </span>
            )}
          </div>

          <div className="mt-7 flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-300 sm:flex">
              <Wrench className="h-5 w-5" />
            </div>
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
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Public Web
                </span>
                <span className="h-2 w-2 rounded-full bg-amber-500" />
              </div>
              <div className="mt-1.5 text-[0.88rem] font-bold text-slate-950 dark:text-white">
                Upgrading
              </div>
              <p className="mt-0.5 text-[0.76rem] text-slate-600 dark:text-slate-400">
                Rolling deployment in progress
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Live Platforms
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="mt-1.5 text-[0.88rem] font-bold text-slate-950 dark:text-white">
                IndiChat &amp; GitSQL
              </div>
              <p className="mt-0.5 text-[0.76rem] text-slate-600 dark:text-slate-400">
                Operating on isolated clusters
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Data &amp; Security
                </span>
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="mt-1.5 text-[0.88rem] font-bold text-slate-950 dark:text-white">
                Protected
              </div>
              <p className="mt-0.5 text-[0.76rem] text-slate-600 dark:text-slate-400">
                Zero data loss during cutover
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
            <a
              href="mailto:hello@innodaredevil.com"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-[0.86rem] font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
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
                className="font-mono text-[0.78rem] font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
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
