import { Search } from "lucide-react";
import { useId } from "react";
import { Input } from "./input";

export function SearchField({ action, query = "", placeholder = "Search…" }: {
  action: string;
  query?: string;
  placeholder?: string;
}) {
  const inputId = useId();
  return (
    <form action={action} method="get" role="search" className="relative w-full max-w-sm">
      <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-red-400/70" size={17} />
      <label className="sr-only" htmlFor={inputId}>Search</label>
      <Input autoComplete="off" defaultValue={query} id={inputId} name="q" placeholder={placeholder} className="pl-10 pr-16" />
      <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-zinc-400 dark:hover:text-red-300 dark:focus-visible:outline-red-400" type="submit">Search</button>
    </form>
  );
}
