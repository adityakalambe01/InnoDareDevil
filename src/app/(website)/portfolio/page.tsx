import { ContentCard } from "@/components/sections/content-card";
import { PageHeading } from "@/components/sections/page-heading";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { listActiveProjectCategories, listPublishedProjects } from "@/features/public-content/queries";
import { pageCount } from "@/lib/pagination";

type SearchParams = Record<string, string | string[] | undefined>;
function first(value: string | string[] | undefined) { return Array.isArray(value) ? value[0] : value; }
function safePage(value: string | undefined) { return value && /^\d+$/.test(value) && Number(value) <= 10_000 ? Number(value) : 1; }

export const metadata = { title: "Portfolio", description: "Explore InnoDareDevil case studies and selected work." };

export default async function PortfolioPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 100) ?? "";
  const category = first(params.category)?.slice(0, 120) ?? "";
  const page = safePage(first(params.page));
  const [data, categories] = await Promise.all([
    listPublishedProjects({ page, limit: 12, q, category }),
    listActiveProjectCategories(),
  ]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Selected work" title="Case studies with context." description="See the challenge, solution, and results behind each published project. Sample work is labeled clearly." />
      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/45">{data.total} published {data.total === 1 ? "project" : "projects"}</p>
        <SearchField action="/portfolio" query={q} placeholder="Search projects" />
      </div>
      <nav aria-label="Filter projects by category" className="mt-5 flex flex-wrap gap-2">
        <a className={`rounded-full border px-3 py-1.5 text-sm ${!category ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/portfolio${q ? `?q=${encodeURIComponent(q)}` : ""}`}>All projects</a>
        {categories.map((item) => <a className={`rounded-full border px-3 py-1.5 text-sm ${category === item.slug ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/portfolio?category=${encodeURIComponent(item.slug)}${q ? `&q=${encodeURIComponent(q)}` : ""}`} key={item.id}>{item.name}</a>)}
      </nav>
      {data.items.length ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((project) => (
            <ContentCard
              badge={project.isSample ? <Badge tone="amber">Sample</Badge> : undefined}
              href={`/portfolio/${project.slug}`}
              key={project._id.toString()}
              title={project.title}
            >
              {project.summary}
            </ContentCard>
          ))}
        </div>
      ) : (
        <div className="mt-8"><EmptyState title={q ? "No projects match that search" : "Case studies are being prepared"} description={q ? "Try a broader term." : "Approved case studies will appear here."} /></div>
      )}
      <div className="mt-10"><Pagination currentPage={page} totalPages={pageCount(data.total, data.limit)} hrefForPage={(nextPage) => `/portfolio?page=${nextPage}&q=${encodeURIComponent(q)}${category ? `&category=${encodeURIComponent(category)}` : ""}`} /></div>
    </main>
  );
}
