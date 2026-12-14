import Link from "next/link";

const industries = [
  "SaaS & Dev Tools",
  "Enterprise Comms",
  "AI & Automation",
  "Fintech & FinOps",
  "Real Estate Tech",
  "Healthcare",
  "E-Commerce & Retail",
  "Education & EdTech",
  "Cloud Telemetry",
  "Manufacturing",
  "Legal & Compliance",
  "Venture Startups",
];

export const metadata = {
  title: "Industries",
  description: "Industries served by InnoDareDevil digital product and AI engineering teams.",
};

export default function IndustriesPage() {
  return (
    <main id="top" className="flex-1 bg-white py-16 md:py-22">
      <div className="mx-auto max-w-[1260px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Industries</span>
        </nav>
        <span className="eyebrow-line">Operating Domains</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950 md:text-[3.2rem]">
          Software Shaped Around Real Workflows.
        </h1>
        <p className="mt-3 max-w-[640px] text-[1.02rem] text-slate-600">
          Digital products support distinct compliance, latency, and operational needs across these
          domains.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <li
              key={industry}
              className="rounded-[16px] border border-slate-200 bg-slate-50/80 p-5 shadow-xs"
            >
              <span className="inline-block rounded-full bg-white px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-indigo-600 ring-1 ring-slate-200">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mt-3 text-[1.02rem] font-bold text-slate-950">{industry}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
