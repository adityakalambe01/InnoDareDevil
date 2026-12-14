import Link from "next/link";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { listActiveProjectCategories, listPublishedProjects } from "@/features/public-content/queries";
import { pageCount } from "@/lib/pagination";

type SearchParams = Record<string, string | string[] | undefined>;
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
function safePage(value: string | undefined) {
  return value && /^\d+$/.test(value) && Number(value) <= 10_000 ? Number(value) : 1;
}

export const metadata = {
  title: "Portfolio & Case Studies",
  description: "Explore InnoDareDevil case studies and selected work.",
};

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 100) ?? "";
  const category = first(params.category)?.slice(0, 120) ?? "";
  const page = safePage(first(params.page));
  const [data, categories] = await Promise.all([
    listPublishedProjects({ page, limit: 12, q, category }),
    listActiveProjectCategories(),
  ]);

  return (
    <main id="top" className="flex-1 bg-slate-50 py-16 md:py-22">
      <div className="mx-auto max-w-[1260px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Portfolio</span>
        </nav>
        <span className="eyebrow-line">Selected Work</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950 md:text-[3.2rem]">
          Case Studies With Context.
        </h1>
        <p className="mt-3 max-w-[640px] text-[1.02rem] text-slate-600">
          See the challenge, solution, and results behind each published project. Sample work is
          labeled clearly.
        </p>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.82rem] text-slate-500">
            {data.total} published {data.total === 1 ? "project" : "projects"}
          </p>
          <SearchField action="/portfolio" query={q} placeholder="Search projects" />
        </div>

        <nav aria-label="Filter projects by category" className="mt-5 flex flex-wrap gap-2">
          <Link
            className={`rounded-full border px-3.5 py-1.5 text-[0.84rem] font-semibold transition ${
              !category
                ? "border-slate-950 bg-slate-950 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:text-slate-950"
            }`}
            href={`/portfolio${q ? `?q=${encodeURIComponent(q)}` : ""}`}
          >
            All projects
          </Link>
          {categories.map((item) => (
            <Link
              key={item.id}
              className={`rounded-full border px-3.5 py-1.5 text-[0.84rem] font-semibold transition ${
                category === item.slug
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:text-slate-950"
              }`}
              href={`/portfolio?category=${encodeURIComponent(item.slug)}${
                q ? `&q=${encodeURIComponent(q)}` : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {data.items.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((project) => (
              <Link
                key={project._id.toString()}
                href={`/portfolio/${project.slug}`}
                className="flex flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  {project.isSample && (
                    <span className="mb-3 inline-block rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[0.7rem] font-bold text-amber-700">
                      Sample
                    </span>
                  )}
                  <h2 className="text-[1.15rem] font-bold text-slate-950">{project.title}</h2>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>
                <span className="mt-5 text-[0.84rem] font-semibold text-indigo-600">
                  Inspect case study →
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-[1.15rem] font-bold text-slate-950">
              {q ? "No projects match that search" : "Case studies are being prepared"}
            </h2>
            <p className="mt-2 text-[0.92rem] text-slate-600">
              {q ? "Try a broader term." : "Approved case studies will appear here. Meanwhile, explore "}
              {!q && (
                <Link href="/work" className="font-semibold text-indigo-600 hover:underline">
                  Work &amp; Architecture →
                </Link>
              )}
            </p>
          </div>
        )}

        <div className="mt-10">
          <Pagination
            currentPage={page}
            totalPages={pageCount(data.total, data.limit)}
            hrefForPage={(nextPage) =>
              `/portfolio?page=${nextPage}&q=${encodeURIComponent(q)}${
                category ? `&category=${encodeURIComponent(category)}` : ""
              }`
            }
          />
        </div>
      </div>
    </main>
  );
}
