import { notFound } from "next/navigation";
import { getPublishedPost } from "@/features/public-content/queries";
import { Badge } from "@/components/ui/badge";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  const tags = post.tags as Array<{ _id: { toString(): string }; name: string }> | undefined;
  const author = post.author as { name?: string } | undefined;
  const category = post.category as { name?: string } | undefined;
  const publishedDate = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en", { dateStyle: "long" }) : undefined;

  return (
    <main className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-24">
      <article>
        <header className="max-w-3xl">
          <div className="flex flex-wrap gap-2">{category?.name && <Badge tone="purple">{category.name}</Badge>}{tags?.map((tag) => <Badge key={tag._id.toString()}>{tag.name}</Badge>)}</div>
          <h1 className="mt-5 text-4xl font-medium tracking-[-.04em] sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/60">{post.excerpt}</p>
          <p className="mt-6 text-sm text-white/40">{[author?.name, publishedDate].filter(Boolean).join(" · ")}</p>
        </header>
        <div className="mt-12 max-w-3xl whitespace-pre-wrap break-words text-base leading-8 text-white/75">{post.content}</div>
      </article>
    </main>
  );
}
