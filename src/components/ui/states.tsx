import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-white/15">
      <h2 className="text-base font-medium text-slate-950 dark:text-white">{title}</h2>
      {description && <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-white/55">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none dark:bg-white/[.07] ${className}`} />;
}

export function ErrorState({ title = "Something went wrong", description, action }: { title?: string; description: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-8 dark:border-rose-300/15 dark:bg-rose-300/[.04]" role="alert">
      <h2 className="font-medium text-rose-900 dark:text-rose-100">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-rose-800/80 dark:text-white/60">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
