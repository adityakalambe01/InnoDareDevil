export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center" aria-live="polite" aria-busy="true">
      <div className="flex items-center gap-3 text-sm text-white/60">
        <span className="h-2 w-2 animate-pulse rounded-full bg-violet-300" />
        Loading InnoDareDevil…
      </div>
    </main>
  );
}
