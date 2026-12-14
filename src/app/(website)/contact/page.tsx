import type { Metadata } from "next";
import Link from "next/link";
import { ContactScopingForm } from "@/components/sections/contact-scoping-form";

export const metadata: Metadata = {
  title: "Contact & Project Scoping",
  description:
    "Start a custom software, AI, or SaaS project with InnoDareDevil—or inquire about deploying IndiChat for Organization, ServerHeartbeat, or GitSQL.",
};

export default function ContactPage() {
  return (
    <main id="top" className="flex-1">
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-16 md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav
            className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-slate-950">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900">Contact</span>
          </nav>
          <span className="eyebrow-line">01 // Project Scoping</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            What Are We
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Building Next?
            </span>
          </h1>
          <p className="mt-4 max-w-[660px] text-[1.05rem] text-slate-600">
            Share your technical goals, target stack, or interest in IndiChat for Organization—our
            engineering team will review and respond with concrete next steps.
          </p>
        </div>
      </section>

      <section className="bg-[#07090f] py-16 text-white md:py-20">
        <ContactScopingForm />
      </section>
    </main>
  );
}
