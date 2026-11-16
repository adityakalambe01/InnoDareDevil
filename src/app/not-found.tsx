import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-violet-300">404</p>
        <h1 className="mt-3 text-4xl font-medium">This page is off the map.</h1>
        <p className="mt-4 text-white/60">The page may have moved, or the address may be wrong.</p>
        <Link className="quiet-link mt-7 inline-block rounded-full border border-white/15 px-5 py-3 text-sm" href="/">Back to home</Link>
      </div>
    </main>
  );
}
