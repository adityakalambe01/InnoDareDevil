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
        <span aria-disabled="true" className="rounded-lg border border-white/10 px-3 py-2 text-sm opacity-40">Previous</span>
      ) : (
        <Link className="rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/[.05]" href={hrefForPage(currentPage - 1)}>Previous</Link>
      )}
      <p className="text-sm text-white/55" aria-live="polite">Page {currentPage} of {totalPages}</p>
      {currentPage >= totalPages ? (
        <span aria-disabled="true" className="rounded-lg border border-white/10 px-3 py-2 text-sm opacity-40">Next</span>
      ) : (
        <Link className="rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/[.05]" href={hrefForPage(currentPage + 1)}>Next</Link>
      )}
    </nav>
  );
}
