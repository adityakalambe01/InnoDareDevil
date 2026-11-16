"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div className="max-w-md">
        <p className="eyebrow text-xs uppercase tracking-[0.2em] text-violet-200">Unexpected error</p>
        <h1 className="mt-4 text-3xl font-medium">That didn’t go as planned.</h1>
        <p className="mt-3 text-sm leading-6 text-white/60">Please try again. If the issue continues, come back in a little while.</p>
        <button className="primary-button mt-7 rounded-full px-5 py-3 text-sm font-semibold" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
