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
      <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" size={17} />
      <label className="sr-only" htmlFor={inputId}>Search</label>
      <Input autoComplete="off" defaultValue={query} id={inputId} name="q" placeholder={placeholder} className="pl-10 pr-16" />
      <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs text-slate-500 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-indigo-500 dark:text-white/50 dark:hover:text-white dark:focus-visible:outline-violet-300" type="submit">Search</button>
    </form>
  );
}
