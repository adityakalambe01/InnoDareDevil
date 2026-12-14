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
        <span aria-disabled="true" className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 opacity-60 dark:border-white/10 dark:text-white/40">Previous</span>
      ) : (
        <Link className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[.05]" href={hrefForPage(currentPage - 1)}>Previous</Link>
      )}
      <p className="text-sm text-slate-600 dark:text-white/55" aria-live="polite">Page {currentPage} of {totalPages}</p>
      {currentPage >= totalPages ? (
        <span aria-disabled="true" className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 opacity-60 dark:border-white/10 dark:text-white/40">Next</span>
      ) : (
        <Link className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[.05]" href={hrefForPage(currentPage + 1)}>Next</Link>
      )}
    </nav>
  );
}
