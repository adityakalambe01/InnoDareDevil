import { notFound } from "next/navigation";
import { PageHeading } from "@/components/sections/page-heading";
import { getOpenCareer } from "@/features/public-content/queries";

export default async function CareerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const career = await getOpenCareer(slug);
  if (!career) notFound();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Open role" title={career.title} description={[career.location, career.employmentType.replaceAll("-", " ")].filter(Boolean).join(" · ")} />
      <article className="mt-12 max-w-3xl whitespace-pre-wrap text-sm leading-7 text-slate-700 dark:text-white/65">{career.description}</article>
      <p className="mt-10 text-sm text-slate-500 dark:text-white/45">Applications can’t be submitted through the site yet.</p>
    </main>
  );
}
