import { notFound } from "next/navigation";
import { PageHeading } from "@/components/sections/page-heading";
import { Badge } from "@/components/ui/badge";
import { getPublishedService } from "@/features/public-content/queries";

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getPublishedService(slug);
  if (!service) notFound();
  const features = service.features as Array<{ title: string; description?: string }> | undefined;
  const technologies = service.technologies as string[] | undefined;

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Service" title={service.title} description={service.summary}>
        <Badge tone="purple">{service.category?.name ?? "InnoDareDevil"}</Badge>
      </PageHeading>
      <article className="mt-12 max-w-3xl">
        <div className="whitespace-pre-wrap text-base leading-8 text-slate-700 dark:text-white/70">{service.body}</div>
        {features && features.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-medium text-slate-950 dark:text-white">What this service includes</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <li className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.02]" key={`${feature.title}-${index}`}>
                  <h3 className="font-medium text-slate-950 dark:text-white">{feature.title}</h3>
                  {feature.description && <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-white/55">{feature.description}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}
        {technologies && technologies.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-medium text-slate-950 dark:text-white">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {technologies.map((technology) => <li key={technology}><Badge>{technology}</Badge></li>)}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
