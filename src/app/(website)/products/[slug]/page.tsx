import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedProduct } from "@/features/public-content/queries";

const LABELS: Record<string, string> = {
  concept: "Concept",
  "in-development": "In Development",
  upcoming: "Upcoming",
  beta: "Beta",
  live: "Live",
  discontinued: "Discontinued",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublishedProduct(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  const seo = product.seo as { title?: string; description?: string; noIndex?: boolean } | undefined;
  return {
    title: seo?.title || product.name,
    description: seo?.description || product.summary,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getPublishedProduct(slug);
  if (!product) notFound();

  const features = product.features as Array<{ title: string; description?: string }> | undefined;
  const technologies = product.technologies as string[] | undefined;
  const pricing = product.pricing as
    | { model?: string; startingPrice?: number; currency?: string; note?: string }
    | undefined;

  return (
    <main id="top" className="flex-1 bg-white">
      <section className="bg-[#050205] py-16 text-white md:py-22">
        <div className="mx-auto max-w-[1100px] px-6">
          <nav
            className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-400"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            <span>/</span>
            <span className="text-slate-200">{product.name}</span>
          </nav>

          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.72rem] font-semibold ${
              product.lifecycleStatus === "live"
                ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                : "border-amber-400/30 bg-amber-500/15 text-amber-300"
            }`}
          >
            {LABELS[product.lifecycleStatus] ?? product.lifecycleStatus}
          </span>

          <h1 className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-white md:text-[3.3rem]">
            {product.name}
          </h1>
          <p className="mt-4 max-w-[680px] text-[1.05rem] leading-relaxed text-slate-300">
            {product.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {product.lifecycleStatus === "live" && product.productUrl && (
              <a
                href={product.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-[11px] bg-emerald-600 px-6 text-[0.92rem] font-semibold text-white transition hover:bg-emerald-500"
              >
                Launch Live Product ↗
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[11px] border border-white/20 bg-white/5 px-6 text-[0.92rem] font-semibold text-white transition hover:bg-white/10"
            >
              Inquire About {product.name} →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="max-w-[780px] whitespace-pre-wrap text-[1.02rem] leading-[1.75] text-slate-700">
            {product.description}
          </div>

          {features && features.length > 0 && (
            <div className="mt-12">
              <h2 className="text-[1.5rem] font-bold text-slate-950">Product Capabilities</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <li
                    key={`${feature.title}-${index}`}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <h3 className="font-bold text-slate-950">{feature.title}</h3>
                    {feature.description && (
                      <p className="mt-1.5 text-[0.9rem] text-slate-600">{feature.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {technologies && technologies.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[0.76rem] font-semibold text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {pricing && pricing.model && pricing.model !== "unannounced" && (
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[0.86rem] text-slate-700">
              Pricing:{" "}
              {pricing.startingPrice !== undefined
                ? `From ${pricing.currency ?? ""} ${pricing.startingPrice}`
                : pricing.model}
              {pricing.note ? ` · ${pricing.note}` : ""}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
