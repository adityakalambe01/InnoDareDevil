import { notFound } from "next/navigation";
import { PageHeading } from "@/components/sections/page-heading";
import { Badge } from "@/components/ui/badge";
import { getPublishedProject } from "@/features/public-content/queries";

export default async function PortfolioProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();
  const technologies = project.technologies as string[] | undefined;

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Case study" title={project.title} description={project.summary}>
        <div className="flex flex-wrap gap-2">
          {project.isSample && <Badge tone="amber">Sample project</Badge>}
          {project.clientNameApproved && project.clientName && <Badge>{project.clientName}</Badge>}
        </div>
      </PageHeading>
      <article className="mt-12 grid max-w-4xl gap-10 md:grid-cols-2">
        <section>
          <h2 className="text-xl font-medium">The challenge</h2>
          <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/65">{project.challenge}</div>
        </section>
        <section>
          <h2 className="text-xl font-medium">The solution</h2>
          <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/65">{project.solution}</div>
        </section>
        {project.results && <section className="md:col-span-2"><h2 className="text-xl font-medium">Results</h2><div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-white/65">{project.results}</div></section>}
        {technologies && technologies.length > 0 && <section className="md:col-span-2"><h2 className="text-lg font-medium">Technologies</h2><ul className="mt-4 flex flex-wrap gap-2">{technologies.map((item) => <li key={item}><Badge>{item}</Badge></li>)}</ul></section>}
        {project.projectUrl && <a className="text-sm text-violet-200 hover:text-white" href={project.projectUrl} rel="noreferrer" target="_blank">Visit project ↗</a>}
      </article>
    </main>
  );
}
