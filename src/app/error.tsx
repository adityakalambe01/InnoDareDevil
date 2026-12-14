"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center text-slate-950 dark:bg-[radial-gradient(circle_at_50%_40%,rgba(185,28,28,0.2),transparent_55%),#050205] dark:text-zinc-50">
      <div className="max-w-md">
        <p className="eyebrow text-xs font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">Unexpected error</p>
        <h1 className="mt-4 text-3xl font-medium">That didn’t go as planned.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-zinc-400">Please try again. If the issue continues, come back in a little while.</p>
        <button className="primary-button mt-7 rounded-full bg-gradient-to-r from-red-600 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] transition hover:from-red-500 hover:to-orange-500" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
