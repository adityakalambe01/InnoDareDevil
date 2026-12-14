import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-red-300 px-6 py-12 text-center dark:border-red-500/25 dark:bg-[#0b0408]/60">
      <h2 className="text-base font-medium text-slate-950 dark:text-white">{title}</h2>
      {description && <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-zinc-400">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-red-100/70 motion-reduce:animate-none dark:bg-red-950/40 ${className}`} />;
}

export function ErrorState({ title = "Something went wrong", description, action }: { title?: string; description: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 dark:border-red-500/30 dark:bg-red-500/10" role="alert">
      <h2 className="font-medium text-red-900 dark:text-red-200">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-red-800/80 dark:text-zinc-300">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
