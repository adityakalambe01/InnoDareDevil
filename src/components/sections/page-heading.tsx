import type { ReactNode } from "react";

export function PageHeading({ eyebrow, title, description, children }: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs font-medium uppercase tracking-[.22em] text-indigo-600 dark:text-violet-200">{eyebrow}</p>
      <h1 className="mt-4 text-4xl font-medium tracking-[-.04em] text-slate-950 dark:text-white sm:text-5xl">{title}</h1>
      {description && <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-white/60">{description}</p>}
      {children && <div className="mt-6">{children}</div>}
    </header>
  );
}
