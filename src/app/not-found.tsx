import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center text-slate-950 dark:bg-[#07090f] dark:text-slate-50">
      <div>
        <p className="font-mono text-sm text-indigo-600 dark:text-violet-300">404</p>
        <h1 className="mt-3 text-4xl font-medium">This page is off the map.</h1>
        <p className="mt-4 text-slate-600 dark:text-white/60">The page may have moved, or the address may be wrong.</p>
        <Link className="quiet-link mt-7 inline-block rounded-full border border-slate-300 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10" href="/">Back to home</Link>
      </div>
    </main>
  );
}
