"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center text-slate-950 dark:bg-[#07090f] dark:text-slate-50">
      <div className="max-w-md">
        <p className="eyebrow text-xs uppercase tracking-[0.2em] text-indigo-600 dark:text-violet-200">Unexpected error</p>
        <h1 className="mt-4 text-3xl font-medium">That didn’t go as planned.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-white/60">Please try again. If the issue continues, come back in a little while.</p>
        <button className="primary-button mt-7 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
