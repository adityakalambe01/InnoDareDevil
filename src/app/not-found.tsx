import Link from "next/link";
import { LuciferLogoMark, LuciferWordmark } from "@/components/ui/lucifer-brand";
import { LuciferEmblem } from "@/components/ui/lucifer-emblem";

export default function NotFound() {
  return (
    <main className="lucifer-hero-glow relative grid min-h-screen place-items-center bg-white px-6 py-16 text-center text-slate-950 dark:bg-[#050205] dark:text-zinc-50">
      {/* Atmospheric Devil Sigil Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute h-80 w-80 text-red-500/[0.07] sm:h-[26rem] sm:w-[26rem]"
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

      <div className="relative z-10 flex max-w-lg flex-col items-center">
        <div className="mb-4 flex items-center gap-2.5">
          <LuciferLogoMark className="h-9 w-9 rounded-xl" />
          <LuciferWordmark className="text-lg" />
        </div>

        <LuciferEmblem size="md" showEmbers className="mb-4" />

        <span className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-red-50 px-3.5 py-1 font-mono text-[0.72rem] font-bold uppercase tracking-[0.18em] text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
          Error 404 // Route Not Found
        </span>

        <div className="mt-4 bg-gradient-to-r from-red-500 via-orange-400 to-amber-300 bg-clip-text font-mono text-7xl font-black tracking-[-0.06em] text-transparent sm:text-8xl">
          404
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-4xl">
          This page is off the map.
        </h1>
        <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-slate-600 dark:text-zinc-400">
          The realm you requested may have moved, or the address is wrong. Return to the main
          command deck.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-[11px] bg-gradient-to-r from-red-600 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_0_24px_rgba(220,38,38,0.45)] transition hover:-translate-y-0.5 hover:from-red-500 hover:to-orange-500"
          >
            Back to Home →
          </Link>
          <Link
            href="/products"
            className="inline-flex h-11 items-center rounded-[11px] border border-red-300 bg-white px-5 text-sm font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-500/30 dark:bg-[#12060a] dark:text-red-200 dark:hover:border-red-500/60 dark:hover:bg-red-950/40"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </main>
  );
}
