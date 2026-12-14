import Link from "next/link";
import { listOpenCareers } from "@/features/public-content/queries";

export const metadata = {
  title: "Careers",
  description: "Explore open engineering, AI, and product roles at InnoDareDevil.",
};

export default async function CareersPage() {
  const roles = await listOpenCareers();

  return (
    <main id="top" className="flex-1 bg-slate-50 py-16 md:py-22">
      <div className="mx-auto max-w-[1100px] px-6">
        <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-slate-950">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Careers</span>
        </nav>
        <span className="eyebrow-line">Careers</span>
        <h1 className="mt-3 text-[2.4rem] font-extrabold tracking-[-0.04em] text-slate-950 md:text-[3.2rem]">
          Build What&apos;s Next.
        </h1>
        <p className="mt-3 max-w-[620px] text-[1.02rem] text-slate-600">
          Explore current opportunities to work on software engineering, AI systems, and live
          platforms.
        </p>

        {roles.length ? (
          <ul className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {roles.map((role) => (
              <li
                key={role._id.toString()}
                className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <Link
                    className="text-[1.12rem] font-bold text-slate-950 hover:text-indigo-600"
                    href={`/careers/${role.slug}`}
                  >
                    {role.title}
                  </Link>
                  <p className="mt-1 font-mono text-[0.78rem] text-slate-500">
                    {[role.location, role.employmentType.replaceAll("-", " ")]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="mt-2 text-[0.92rem] text-slate-600">{role.summary}</p>
                </div>
                <Link
                  className="inline-flex h-9 shrink-0 items-center rounded-lg border border-slate-300 bg-white px-4 text-[0.84rem] font-semibold text-slate-900 hover:bg-slate-50"
                  href={`/careers/${role.slug}`}
                >
                  Role details →
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-[1.15rem] font-bold text-slate-950">No open roles right now</h2>
            <p className="mt-2 text-[0.92rem] text-slate-600">
              New opportunities publish directly via MongoDB when hiring opens.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
