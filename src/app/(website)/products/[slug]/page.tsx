import { notFound } from "next/navigation";
import { PageHeading } from "@/components/sections/page-heading";
import { Badge } from "@/components/ui/badge";
import { getPublishedProduct } from "@/features/public-content/queries";

const labels: Record<string, string> = {
  concept: "Concept",
  "in-development": "In Development",
  upcoming: "Upcoming",
  beta: "Beta",
  live: "Live",
  discontinued: "Discontinued",
};

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getPublishedProduct(slug);
  if (!product) notFound();
  const features = product.features as Array<{ title: string; description?: string }> | undefined;
  const technologies = product.technologies as string[] | undefined;
  const pricing = product.pricing as { model?: string; startingPrice?: number; currency?: string; note?: string } | undefined;

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Product" title={product.name} description={product.summary}>
        <Badge tone={product.lifecycleStatus === "live" ? "green" : "amber"}>{labels[product.lifecycleStatus] ?? product.lifecycleStatus}</Badge>
      </PageHeading>
      <article className="mt-12 max-w-3xl">
        <div className="whitespace-pre-wrap text-base leading-8 text-white/70">{product.description}</div>
        {features && features.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-medium">Product capabilities</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => <li className="rounded-xl border border-white/10 p-4" key={`${feature.title}-${index}`}><h3 className="font-medium">{feature.title}</h3>{feature.description && <p className="mt-2 text-sm text-white/55">{feature.description}</p>}</li>)}
            </ul>
          </section>
        )}
        {technologies && technologies.length > 0 && <ul className="mt-10 flex flex-wrap gap-2">{technologies.map((item) => <li key={item}><Badge>{item}</Badge></li>)}</ul>}
        {pricing && pricing.model && pricing.model !== "unannounced" && (
          <p className="mt-8 text-sm text-white/55">
            {pricing.startingPrice !== undefined ? `From ${pricing.currency ?? ""} ${pricing.startingPrice}` : pricing.model}
            {pricing.note ? ` · ${pricing.note}` : ""}
          </p>
        )}
        {product.lifecycleStatus === "live" && product.productUrl && (
          <a className="primary-button mt-8 inline-flex rounded-full px-5 py-3 text-sm font-semibold" href={product.productUrl} rel="noreferrer" target="_blank">Visit product ↗</a>
        )}
      </article>
    </main>
  );
}
