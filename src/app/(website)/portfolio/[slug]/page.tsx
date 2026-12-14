import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedProject, listPublishedProjects } from "@/features/public-content/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) return { title: "Case Study Not Found" };
  const seo = project.seo as { title?: string; description?: string; noIndex?: boolean } | undefined;
  return {
    title: seo?.title || project.title,
    description: seo?.description || project.summary,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
  };
}

export default async function PortfolioProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();

  const technologies = project.technologies as string[] | undefined;
  const relatedRes = await listPublishedProjects({ limit: 4 }).catch(() => ({ items: [] }));
  const related = relatedRes.items.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <main id="top" className="flex-1 bg-white">
      <section className="bg-[#07090f] py-16 text-white md:py-22">
        <div className="mx-auto max-w-[1100px] px-6">
          <nav
            className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-400"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/portfolio" className="hover:text-white">
              Portfolio
            </Link>
            <span>/</span>
            <span className="text-slate-200">{project.title}</span>
          </nav>

          <div className="flex flex-wrap gap-2">
            {project.isSample && (
              <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 font-mono text-[0.72rem] font-semibold text-amber-300">
                Sample Blueprint
              </span>
            )}
            {project.clientNameApproved && project.clientName && (
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-[0.72rem] font-semibold text-indigo-200">
                Client: {project.clientName}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-white md:text-[3.2rem]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[680px] text-[1.05rem] leading-relaxed text-slate-300">
            {project.summary}
          </p>

          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-11 items-center rounded-[11px] bg-indigo-600 px-6 text-[0.92rem] font-semibold text-white transition hover:bg-indigo-500"
            >
              Visit Project ↗
            </a>
          )}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <h2 className="text-[1.25rem] font-bold text-slate-950">The Challenge</h2>
              <div className="mt-3 whitespace-pre-wrap text-[0.95rem] leading-relaxed text-slate-700">
                {project.challenge}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <h2 className="text-[1.25rem] font-bold text-slate-950">The Solution</h2>
              <div className="mt-3 whitespace-pre-wrap text-[0.95rem] leading-relaxed text-slate-700">
                {project.solution}
              </div>
            </div>
          </div>

          {project.results && (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-7">
              <h2 className="text-[1.25rem] font-bold text-slate-950">Results &amp; Outcomes</h2>
              <div className="mt-3 whitespace-pre-wrap text-[0.95rem] leading-relaxed text-slate-700">
                {project.results}
              </div>
            </div>
          )}

          {technologies && technologies.length > 0 && (
            <div className="mt-10">
              <h2 className="text-[1.1rem] font-bold text-slate-950">Technologies</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[0.76rem] font-semibold text-slate-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-16 border-t border-slate-200 pt-12">
              <h2 className="text-[1.4rem] font-bold text-slate-950">Related Case Studies</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item._id.toString()}
                    href={`/portfolio/${item.slug}`}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-indigo-300 hover:bg-white hover:shadow-md"
                  >
                    {item.isSample && (
                      <span className="mb-2 inline-block rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-amber-700">
                        Sample
                      </span>
                    )}
                    <h3 className="font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-[0.88rem] text-slate-600">{item.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
