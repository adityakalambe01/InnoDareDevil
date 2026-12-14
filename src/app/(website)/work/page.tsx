import type { Metadata } from "next";
import Link from "next/link";
import { ProductionStackGrid, WorkCaseFrame } from "@/components/sections/work-showcase";
import { listPublishedProjects } from "@/features/public-content/queries";

export const metadata: Metadata = {
  title: "Work & Architecture Showcase",
  description:
    "Explore InnoDareDevil live product architectures, sample client engineering blueprints, domain expertise, and filterable production technology stack.",
};

const DOMAINS = [
  "SaaS & Dev Tools",
  "Enterprise Comms",
  "AI & Automation",
  "Fintech & FinOps",
  "Real Estate Tech",
  "Healthcare",
  "E-Commerce",
  "Education & EdTech",
  "Cloud Telemetry",
  "Manufacturing",
  "Legal & Compliance",
  "Venture Startups",
];

export default async function WorkPage() {
  let publishedCases: Array<{ id: string; title: string; slug: string; summary: string; isSample: boolean; clientName?: string }> = [];
  try {
    const res = await listPublishedProjects({ limit: 6 });
    publishedCases = res.items.map((item) => ({
      id: item._id.toString(),
      title: item.title,
      slug: item.slug,
      summary: item.summary,
      isSample: Boolean(item.isSample),
      clientName:
        (item as { clientNameApproved?: boolean; clientName?: string }).clientNameApproved &&
        (item as { clientName?: string }).clientName
          ? (item as { clientName?: string }).clientName
          : undefined,
    }));
  } catch {
    // Graceful fallback when MongoDB is unavailable
  }

  return (
    <main id="top" className="flex-1">
      <section className="lucifer-hero-glow border-b border-red-200/70 bg-gradient-to-b from-white to-red-50/30 py-16 md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-950">Home</Link>
            <span>/</span>
            <span className="text-slate-900">Work &amp; Architecture</span>
          </nav>
          <span className="eyebrow-line">01 // Architecture &amp; Case Studies</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            System Design
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
              In Production.
            </span>
          </h1>
          <p className="mt-4 max-w-[660px] text-[1.05rem] text-slate-600">
            Examine architectural decisions from our live platforms alongside clearly labeled
            sample blueprints, our filterable stack, and operating domains.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="eyebrow-line">02 // Architecture Case Showcase</span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
                Real Platforms &amp; Sample Blueprints.
              </h2>
            </div>
            <p className="max-w-[440px] text-[0.94rem] text-slate-600">
              Approved client case studies publish via MongoDB CMS; sample client blueprints below
              are clearly marked.
            </p>
          </div>
          <WorkCaseFrame />
          {publishedCases.length > 0 && (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {publishedCases.map((c) => (
                <Link
                  key={c.id}
                  href={`/portfolio/${c.slug}`}
                  className="rounded-[18px] border border-slate-200 bg-slate-50 p-6 transition hover:border-red-500/45 hover:bg-white hover:shadow-md"
                >
                  <div className="flex flex-wrap gap-2">
                    {c.isSample && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-amber-700">
                        Sample
                      </span>
                    )}
                    {c.clientName && (
                      <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-red-700">
                        {c.clientName}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-[1.1rem] font-bold text-slate-950">{c.title}</h3>
                  <p className="mt-2 text-[0.88rem] text-slate-600">{c.summary}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="stack" className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <ProductionStackGrid />
        </div>
      </section>

      <section id="industries" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-line">04 // Operating Domains</span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-slate-950 md:text-[2.4rem]">
                Software Shaped Around Real Workflows.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
            >
              Discuss Your Domain →
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DOMAINS.map((name, idx) => (
              <div
                key={name}
                className="rounded-[16px] border border-slate-200 bg-slate-50/70 p-5"
              >
                <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-slate-600 ring-1 ring-slate-200">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[1rem] font-bold text-slate-950">{name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
