import Link from "next/link";
import { PageHeading } from "@/components/sections/page-heading";
import { EmptyState } from "@/components/ui/states";
import { listOpenCareers } from "@/features/public-content/queries";

export const metadata = { title: "Careers", description: "Explore open roles at InnoDareDevil." };

export default async function CareersPage() {
  const roles = await listOpenCareers();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Careers" title="Build what’s next." description="Explore current opportunities to work on software engineering, AI, and emerging technology." />
      {roles.length ? (
        <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {roles.map((role) => <li className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between" key={role._id.toString()}><div><Link className="text-lg font-medium hover:text-violet-200" href={`/careers/${role.slug}`}>{role.title}</Link><p className="mt-2 text-sm text-white/55">{[role.location, role.employmentType.replaceAll("-", " ")].filter(Boolean).join(" · ")}</p><p className="mt-2 text-sm text-white/60">{role.summary}</p></div><Link className="text-sm text-violet-200 hover:text-white" href={`/careers/${role.slug}`}>Role details →</Link></li>)}
        </ul>
      ) : (
        <div className="mt-10"><EmptyState title="No open roles right now" description="New opportunities will be posted here when available." /></div>
      )}
      <p className="mt-8 text-xs leading-5 text-white/40">Application submissions will be available when the careers workflow is enabled.</p>
    </main>
  );
}
