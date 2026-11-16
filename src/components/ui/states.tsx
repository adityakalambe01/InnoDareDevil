import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 px-6 py-12 text-center">
      <h2 className="text-base font-medium">{title}</h2>
      {description && <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/55">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-white/[.07] motion-reduce:animate-none ${className}`} />;
}

export function ErrorState({ title = "Something went wrong", description, action }: { title?: string; description: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-rose-300/15 bg-rose-300/[.04] px-6 py-8" role="alert">
      <h2 className="font-medium text-rose-100">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-white/60">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
