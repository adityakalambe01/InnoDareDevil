import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for InnoDareDevil websites and inquiry handling.",
};

export default function PrivacyPage() {
  return (
    <main id="top" className="flex-1 bg-white py-16 md:py-22">
      <div className="mx-auto max-w-[900px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Privacy Policy</span>
        </nav>
        <span className="eyebrow-line">Legal</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-[0.8rem] text-amber-700">
          Status: Pre-launch template — replace with final counsel-approved legal copy before public release.
        </p>

        <div className="mt-8 space-y-6 text-[0.98rem] leading-relaxed text-slate-700">
          <section>
            <h2 className="text-[1.2rem] font-bold text-slate-950">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a project scoping or contact inquiry, we collect the name, work
              email, optional company/phone details, and project brief you explicitly provide with
              consent.
            </p>
          </section>
          <section>
            <h2 className="text-[1.2rem] font-bold text-slate-950">2. How We Use Information</h2>
            <p className="mt-2">
              Submitted inquiry data is used solely to evaluate and respond to your engineering or
              product request. We do not sell personal data or run third-party ad trackers.
            </p>
          </section>
          <section>
            <h2 className="text-[1.2rem] font-bold text-slate-950">3. Security &amp; Retention</h2>
            <p className="mt-2">
              Admin access is protected with bcrypt password hashing, SHA-256 opaque HTTP-only
              sessions, and role-based access control. Contact{" "}
              <a href="mailto:hello@innodaredevil.com" className="font-semibold text-indigo-600 underline">
                hello@innodaredevil.com
              </a>{" "}
              for deletion requests.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
