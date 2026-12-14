import Link from "next/link";
import { getSiteConfig } from "@/features/public-content/queries";
import { DEFAULT_HOME_INDUSTRIES, DEFAULT_PAGE_CONFIGS } from "@/lib/site-defaults";

export const metadata = {
  title: "Industries",
  description: "Industries served by InnoDareDevil digital product and AI engineering teams.",
};

export default async function IndustriesPage() {
  const [pageCfg, industriesCfg] = await Promise.all([
    getSiteConfig("page.industries", DEFAULT_PAGE_CONFIGS["page.industries"]),
    getSiteConfig("home.industries", DEFAULT_HOME_INDUSTRIES),
  ]);

  return (
    <main id="top" className="flex-1 bg-white py-16 md:py-22">
      <div className="mx-auto max-w-[1260px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Industries</span>
        </nav>
        <span className="eyebrow-line">{pageCfg.eyebrow}</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950 md:text-[3.2rem]">
          {pageCfg.title}
        </h1>
        <p className="mt-3 max-w-[640px] text-[1.02rem] text-slate-600">
          {pageCfg.description}
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industriesCfg.items.map((industry, index) => (
            <li
              key={industry.name}
              className="rounded-[16px] border border-slate-200 bg-slate-50/80 p-5 shadow-xs"
            >
              <div className="font-mono text-[0.68rem] font-bold text-indigo-600">
                {String(index + 1).padStart(2, "0")} {"//"} {industry.tag}
              </div>
              <div className="mt-1.5 text-[1rem] font-bold text-slate-950">{industry.name}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
