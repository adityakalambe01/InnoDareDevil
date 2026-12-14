import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for InnoDareDevil websites and consulting engagements.",
};

export default function TermsPage() {
  return (
    <main id="top" className="flex-1 bg-white py-16 md:py-22">
      <div className="mx-auto max-w-[900px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Terms of Service</span>
        </nav>
        <span className="eyebrow-line">Legal</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950">
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-[0.8rem] text-amber-700">
          Status: Pre-launch template — replace with final counsel-approved legal copy before public release.
        </p>

        <div className="mt-8 space-y-6 text-[0.98rem] leading-relaxed text-slate-700">
          <section>
            <h2 className="text-[1.2rem] font-bold text-slate-950">1. Website &amp; Product Information</h2>
            <p className="mt-2">
              This website presents InnoDareDevil&apos;s software engineering services and live
              platforms. Live vs. roadmap capabilities are labeled explicitly.
            </p>
          </section>
          <section>
            <h2 className="text-[1.2rem] font-bold text-slate-950">2. Client Engagements &amp; IP</h2>
            <p className="mt-2">
              Custom engineering engagements are governed by separate mutual NDAs and Master
              Services Agreements, under which clients retain 100% ownership of custom deliverables.
            </p>
          </section>
          <section>
            <h2 className="text-[1.2rem] font-bold text-slate-950">3. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be directed to{" "}
              <a href="mailto:hello@innodaredevil.com" className="font-semibold text-indigo-600 underline">
                hello@innodaredevil.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
