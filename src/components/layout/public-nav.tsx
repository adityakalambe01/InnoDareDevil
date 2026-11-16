import Link from "next/link";

const links = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/portfolio", label: "Work" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

export function PublicNav() {
  return (
    <header className="relative z-20 border-b border-white/[.07]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <Link className="w-fit text-lg font-semibold tracking-tight" href="/">
          Inno<span className="text-violet-300">Dare</span>Devil
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/60">
          {links.map((link) => (
            <Link className="transition-colors hover:text-white focus-visible:text-white" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
