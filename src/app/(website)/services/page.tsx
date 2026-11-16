import { EmptyState } from "@/components/ui/states";
import { PageHeading } from "@/components/sections/page-heading";
import { ContentCard } from "@/components/sections/content-card";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { listPublishedServices } from "@/features/public-content/queries";
import { listActiveServiceCategories } from "@/features/public-content/queries";
import { pageCount } from "@/lib/pagination";

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function safePage(value: string | undefined) {
  return value && /^\d+$/.test(value) && Number(value) <= 10_000 ? Number(value) : 1;
}

export const metadata = { title: "Services", description: "Explore InnoDareDevil software, AI, and digital product services." };

export default async function ServicesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 100) ?? "";
  const category = first(params.category)?.slice(0, 120) ?? "";
  const page = safePage(first(params.page));
  const [data, categories] = await Promise.all([
    listPublishedServices({ page, limit: 12, q, category }),
    listActiveServiceCategories(),
  ]);
  const totalPages = pageCount(data.total, data.limit);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Capabilities" title="Services built around ambitious ideas." description="Software engineering, AI, and emerging technologies for products that need to scale." />
      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/45">{data.total} published {data.total === 1 ? "service" : "services"}</p>
        <SearchField action="/services" query={q} placeholder="Search services" />
      </div>
      <nav aria-label="Filter services by category" className="mt-5 flex flex-wrap gap-2">
        <a className={`rounded-full border px-3 py-1.5 text-sm ${!category ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/services${q ? `?q=${encodeURIComponent(q)}` : ""}`}>All services</a>
        {categories.map((item) => <a className={`rounded-full border px-3 py-1.5 text-sm ${category === item.slug ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/services?category=${encodeURIComponent(item.slug)}${q ? `&q=${encodeURIComponent(q)}` : ""}`} key={item.id}>{item.name}</a>)}
      </nav>
      {data.items.length ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((service) => (
            <ContentCard href={`/services/${service.slug}`} key={service._id.toString()} title={service.title}>
              {service.summary}
            </ContentCard>
          ))}
        </div>
      ) : (
        <div className="mt-8"><EmptyState title={q ? "No services match that search" : "Services are being prepared"} description={q ? "Try a broader term." : "Published service details will appear here."} /></div>
      )}
      <div className="mt-10">
        <Pagination currentPage={page} totalPages={totalPages} hrefForPage={(nextPage) => `/services?page=${nextPage}&q=${encodeURIComponent(q)}${category ? `&category=${encodeURIComponent(category)}` : ""}`} />
      </div>
    </main>
  );
}
