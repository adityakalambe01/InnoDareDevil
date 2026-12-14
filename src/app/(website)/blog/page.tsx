import Link from "next/link";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { listActiveBlogCategories, listPublishedPosts } from "@/features/public-content/queries";
import { pageCount } from "@/lib/pagination";

type SearchParams = Record<string, string | string[] | undefined>;
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
function safePage(value: string | undefined) {
  return value && /^\d+$/.test(value) && Number(value) <= 10_000 ? Number(value) : 1;
}

export const metadata = {
  title: "Blog & Engineering Insights",
  description: "Read about software engineering, AI systems, and digital product development.",
};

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
    <main id="top" className="flex-1 bg-slate-50 py-16 md:py-22">
      <div className="mx-auto max-w-[1260px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Blog</span>
        </nav>
        <span className="eyebrow-line">Insights &amp; Articles</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950 md:text-[3.2rem]">
          Ideas, Explained With Care.
        </h1>
        <p className="mt-3 max-w-[640px] text-[1.02rem] text-slate-600">
          Published engineering notes and articles on software architecture, AI, and product craft.
        </p>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.82rem] text-slate-500">
            {data.total} published {data.total === 1 ? "article" : "articles"}
          </p>
          <SearchField action="/blog" query={q} placeholder="Search articles" />
        </div>

        <nav aria-label="Filter articles by category" className="mt-5 flex flex-wrap gap-2">
          <Link
            className={`rounded-full border px-3.5 py-1.5 text-[0.84rem] font-semibold transition ${
              !category
                ? "border-slate-950 bg-slate-950 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:text-slate-950"
            }`}
            href={`/blog${q ? `?q=${encodeURIComponent(q)}` : ""}`}
          >
            All articles
          </Link>
          {categories.map((item) => (
            <Link
              key={item.id}
              className={`rounded-full border px-3.5 py-1.5 text-[0.84rem] font-semibold transition ${
                category === item.slug
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:text-slate-950"
              }`}
              href={`/blog?category=${encodeURIComponent(item.slug)}${
                q ? `&q=${encodeURIComponent(q)}` : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {data.items.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((post) => (
              <Link
                key={post._id.toString()}
                href={`/blog/${post.slug}`}
                className="flex flex-col justify-between rounded-[18px] border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <h2 className="text-[1.15rem] font-bold text-slate-950">{post.title}</h2>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-5 text-[0.84rem] font-semibold text-indigo-600">
                  Read article →
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-[1.15rem] font-bold text-slate-950">
              {q ? "No articles match that search" : "Articles are being prepared"}
            </h2>
            <p className="mt-2 text-[0.92rem] text-slate-600">
              {q ? "Try a broader term." : "Published writing will appear here. Meanwhile, explore "}
              {!q && (
                <Link href="/insights" className="font-semibold text-indigo-600 hover:underline">
                  Engineering Insights →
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
              `/blog?page=${nextPage}&q=${encodeURIComponent(q)}${
                category ? `&category=${encodeURIComponent(category)}` : ""
              }`
            }
          />
        </div>
      </div>
    </main>
  );
}
