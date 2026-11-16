import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <Link className="font-medium text-white/65" href="/">InnoDareDevil</Link>
        <span>Dare to Innovate. Build Beyond.</span>
      </div>
    </footer>
  );
}
