import Link from "next/link";

export function Pagination({ currentPage, totalPages, hrefForPage }: {
  currentPage: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-4">
      {currentPage <= 1 ? (
        <span aria-disabled="true" className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 opacity-60 dark:border-red-500/15 dark:text-zinc-600">Previous</span>
      ) : (
        <Link className="rounded-lg border border-red-200 px-3 py-2 text-sm text-slate-700 hover:bg-red-50 dark:border-red-500/25 dark:text-zinc-200 dark:hover:border-red-500/50 dark:hover:bg-red-500/15" href={hrefForPage(currentPage - 1)}>Previous</Link>
      )}
      <p className="font-mono text-sm text-slate-600 dark:text-zinc-400" aria-live="polite">Page {currentPage} of {totalPages}</p>
      {currentPage >= totalPages ? (
        <span aria-disabled="true" className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 opacity-60 dark:border-red-500/15 dark:text-zinc-600">Next</span>
      ) : (
        <Link className="rounded-lg border border-red-200 px-3 py-2 text-sm text-slate-700 hover:bg-red-50 dark:border-red-500/25 dark:text-zinc-200 dark:hover:border-red-500/50 dark:hover:bg-red-500/15" href={hrefForPage(currentPage + 1)}>Next</Link>
      )}
    </nav>
  );
}
