import Link from "next/link";
import type { ReactNode } from "react";

export function ContentCard({ href, eyebrow, title, children, badge }: {
  href: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <Link className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-indigo-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[.025] dark:hover:border-violet-300/25 dark:hover:bg-white/[.045]" href={href}>
      <div className="flex items-start justify-between gap-3">
        {eyebrow && <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-white/40">{eyebrow}</p>}
        {badge}
      </div>
      <h2 className="mt-4 text-lg font-medium tracking-tight text-slate-950 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-violet-100">{title}</h2>
      {children && <div className="mt-2 text-sm leading-6 text-slate-600 dark:text-white/55">{children}</div>}
      <span aria-hidden="true" className="mt-auto pt-6 text-sm text-indigo-600 dark:text-violet-200/70">Explore <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
    </Link>
  );
}
