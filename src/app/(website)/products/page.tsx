import { Badge } from "@/components/ui/badge";
import { ContentCard } from "@/components/sections/content-card";
import { PageHeading } from "@/components/sections/page-heading";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/states";
import { listActiveProductCategories, listPublishedProducts } from "@/features/public-content/queries";
import { pageCount } from "@/lib/pagination";

type SearchParams = Record<string, string | string[] | undefined>;
const labels: Record<string, string> = {
  concept: "Concept",
  "in-development": "In Development",
  upcoming: "Upcoming",
  beta: "Beta",
  live: "Live",
  discontinued: "Discontinued",
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function safePage(value: string | undefined) {
  return value && /^\d+$/.test(value) && Number(value) <= 10_000 ? Number(value) : 1;
}

export const metadata = { title: "Products", description: "Explore InnoDareDevil products and digital platforms." };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 100) ?? "";
  const category = first(params.category)?.slice(0, 120) ?? "";
  const page = safePage(first(params.page));
  const [data, categories] = await Promise.all([
    listPublishedProducts({ page, limit: 12, q, category }),
    listActiveProductCategories(),
  ]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Products" title="Ideas taking product form." description="Browse offerings by their real development stage. Concept and in-development products are clearly labeled." />
      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/45">{data.total} published {data.total === 1 ? "product" : "products"}</p>
        <SearchField action="/products" query={q} placeholder="Search products" />
      </div>
      <nav aria-label="Filter products by category" className="mt-5 flex flex-wrap gap-2">
        <a className={`rounded-full border px-3 py-1.5 text-sm ${!category ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/products${q ? `?q=${encodeURIComponent(q)}` : ""}`}>All products</a>
        {categories.map((item) => <a className={`rounded-full border px-3 py-1.5 text-sm ${category === item.slug ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/products?category=${encodeURIComponent(item.slug)}${q ? `&q=${encodeURIComponent(q)}` : ""}`} key={item.id}>{item.name}</a>)}
      </nav>
      {data.items.length ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((product) => (
            <ContentCard
              badge={<Badge tone={product.lifecycleStatus === "live" ? "green" : product.lifecycleStatus === "beta" ? "blue" : "amber"}>{labels[product.lifecycleStatus] ?? product.lifecycleStatus}</Badge>}
              href={`/products/${product.slug}`}
              key={product._id.toString()}
              title={product.name}
            >
              {product.summary}
            </ContentCard>
          ))}
        </div>
      ) : (
        <div className="mt-8"><EmptyState title={q ? "No products match that search" : "Products are being prepared"} description={q ? "Try a broader term." : "Published product details will appear here, with their development status."} /></div>
      )}
      <div className="mt-10"><Pagination currentPage={page} totalPages={pageCount(data.total, data.limit)} hrefForPage={(nextPage) => `/products?page=${nextPage}&q=${encodeURIComponent(q)}${category ? `&category=${encodeURIComponent(category)}` : ""}`} /></div>
    </main>
  );
}
