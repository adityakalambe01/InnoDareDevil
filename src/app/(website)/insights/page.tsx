import type { Metadata } from "next";
import Link from "next/link";
import { InsightsGrid } from "@/components/sections/insights-grid";

export const metadata: Metadata = {
  title: "Engineering Insights",
  description:
    "Architectural perspectives and technical deep-dives from InnoDareDevil across E2EE workspaces, Git-native relational SQL, self-hosted telemetry, and Next.js security.",
};

export default function InsightsPage() {
  return (
    <main id="top" className="flex-1">
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-950">Home</Link>
            <span>/</span>
            <span className="text-slate-900">Insights</span>
          </nav>
          <span className="eyebrow-line">01 // Engineering Insights</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            Technical Notes &amp;
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
              Architecture Deep-Dives.
            </span>
          </h1>
          <p className="mt-4 max-w-[660px] text-[1.05rem] text-slate-600">
            Click any note below to read the full technical breakdown in-page or explore the
            corresponding live platform.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <InsightsGrid />
        </div>
      </section>
    </main>
  );
}
