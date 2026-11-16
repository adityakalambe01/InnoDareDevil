import { ContentCard } from "@/components/sections/content-card";
import { PageHeading } from "@/components/sections/page-heading";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/states";
import { listActiveBlogCategories, listPublishedPosts } from "@/features/public-content/queries";
import { pageCount } from "@/lib/pagination";

type SearchParams = Record<string, string | string[] | undefined>;
function first(value: string | string[] | undefined) { return Array.isArray(value) ? value[0] : value; }
function safePage(value: string | undefined) { return value && /^\d+$/.test(value) && Number(value) <= 10_000 ? Number(value) : 1; }

export const metadata = { title: "Insights", description: "Read about engineering, AI, and digital product development." };

export default async function BlogPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 100) ?? "";
  const category = first(params.category)?.slice(0, 120) ?? "";
  const page = safePage(first(params.page));
  const [data, categories] = await Promise.all([
    listPublishedPosts({ page, limit: 12, q, category }),
    listActiveBlogCategories(),
  ]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Insights" title="Ideas, explained with care." description="Notes and articles on software engineering, AI, and digital product work." />
      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/45">{data.total} published {data.total === 1 ? "article" : "articles"}</p>
        <SearchField action="/blog" query={q} placeholder="Search articles" />
      </div>
      <nav aria-label="Filter articles by category" className="mt-5 flex flex-wrap gap-2">
        <a className={`rounded-full border px-3 py-1.5 text-sm ${!category ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/blog${q ? `?q=${encodeURIComponent(q)}` : ""}`}>All articles</a>
        {categories.map((item) => <a className={`rounded-full border px-3 py-1.5 text-sm ${category === item.slug ? "border-violet-300/50 bg-violet-300/10 text-white" : "border-white/10 text-white/60 hover:text-white"}`} href={`/blog?category=${encodeURIComponent(item.slug)}${q ? `&q=${encodeURIComponent(q)}` : ""}`} key={item.id}>{item.name}</a>)}
      </nav>
      {data.items.length ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((post) => (
            <ContentCard href={`/blog/${post.slug}`} key={post._id.toString()} title={post.title}>
              {post.excerpt}
            </ContentCard>
          ))}
        </div>
      ) : (
        <div className="mt-8"><EmptyState title={q ? "No articles match that search" : "Articles are being prepared"} description={q ? "Try a broader term." : "Published writing will appear here."} /></div>
      )}
      <div className="mt-10"><Pagination currentPage={page} totalPages={pageCount(data.total, data.limit)} hrefForPage={(nextPage) => `/blog?page=${nextPage}&q=${encodeURIComponent(q)}${category ? `&category=${encodeURIComponent(category)}` : ""}`} /></div>
    </main>
  );
}
