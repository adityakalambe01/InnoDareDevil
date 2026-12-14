import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center text-slate-950 dark:bg-[radial-gradient(circle_at_50%_40%,rgba(185,28,28,0.2),transparent_55%),#050205] dark:text-zinc-50">
      <div>
        <p className="font-mono text-sm font-bold text-red-600 dark:text-red-400">404</p>
        <h1 className="mt-3 text-4xl font-medium">This page is off the map.</h1>
        <p className="mt-4 text-slate-600 dark:text-zinc-400">The page may have moved, or the address may be wrong.</p>
        <Link className="quiet-link mt-7 inline-block rounded-full border border-red-300 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-500/35 dark:text-red-300 dark:hover:bg-red-500/15" href="/">Back to home</Link>
      </div>
    </main>
  );
}
