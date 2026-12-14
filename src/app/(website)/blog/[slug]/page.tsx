import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPost } from "@/features/public-content/queries";
import { SafeMarkdown } from "@/components/ui/safe-markdown";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Article Not Found" };
  const seo = post.seo as { title?: string; description?: string; noIndex?: boolean } | undefined;
  return {
    title: seo?.title || post.title,
    description: seo?.description || post.excerpt,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  const tags = post.tags as Array<{ _id: { toString(): string }; name: string }> | undefined;
  const author = post.author as { name?: string } | undefined;
  const category = post.category as { name?: string } | undefined;
  const effectiveDate = post.publishedAt || (post as { scheduledAt?: Date }).scheduledAt;
  const publishedDate = effectiveDate
    ? new Date(effectiveDate).toLocaleDateString("en", { dateStyle: "long" })
    : undefined;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: effectiveDate ? new Date(effectiveDate).toISOString() : undefined,
    author: author?.name ? { "@type": "Person", name: author.name } : undefined,
  };

  return (
    <main id="top" className="flex-1 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="border-b border-slate-200 bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-[900px] px-6">
          <nav
            className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-slate-950">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-slate-950">
              Blog
            </Link>
            <span>/</span>
            <span className="truncate text-slate-900">{post.title}</span>
          </nav>

          <div className="flex flex-wrap gap-2">
            {category?.name && (
              <span className="rounded-full bg-indigo-50 px-3 py-1 font-mono text-[0.72rem] font-semibold text-indigo-700">
                {category.name}
              </span>
            )}
            {tags?.map((tag) => (
              <span
                key={tag._id.toString()}
                className="rounded-full bg-white px-3 py-1 font-mono text-[0.72rem] font-medium text-slate-600 ring-1 ring-slate-200"
              >
                #{tag.name}
              </span>
            ))}
          </div>

          <h1 className="mt-5 text-[2.2rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-slate-950 md:text-[3rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-[1.08rem] leading-relaxed text-slate-600">{post.excerpt}</p>
          <p className="mt-5 font-mono text-[0.8rem] text-slate-500">
            {[author?.name, publishedDate].filter(Boolean).join(" · ")}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-[900px] px-6 py-14 md:py-18">
        {post.contentFormat === "markdown" ? (
          <SafeMarkdown content={post.content} />
        ) : (
          <div className="whitespace-pre-wrap break-words text-[1.02rem] leading-[1.8] text-slate-700">
            {post.content}
          </div>
        )}
      </article>
    </main>
  );
}
