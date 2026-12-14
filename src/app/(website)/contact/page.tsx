import type { Metadata } from "next";
import Link from "next/link";
import { ContactScopingForm } from "@/components/sections/contact-scoping-form";
import { getSiteConfig } from "@/features/public-content/queries";
import { DEFAULT_PAGE_CONFIGS } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "Contact & Project Scoping",
  description:
    "Start a custom software, AI, or SaaS project with InnoDareDevil—or inquire about deploying IndiChat for Organization, ServerHeartbeat, or GitSQL.",
};

export default async function ContactPage() {
  const pageCfg = await getSiteConfig("page.contact", DEFAULT_PAGE_CONFIGS["page.contact"]);

  return (
    <main id="top" className="flex-1">
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 md:py-22">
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
          <span className="eyebrow-line">{pageCfg.eyebrow}</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            {pageCfg.title}
          </h1>
          <p className="mt-4 max-w-[660px] text-[1.05rem] text-slate-600">
            {pageCfg.description}
          </p>
        </div>
      </section>

      <section className="bg-[#050205] py-16 text-white md:py-20">
        <ContactScopingForm />
      </section>
    </main>
  );
}
