import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function Dropdown({ label, children, className = "" }: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={`group relative ${className}`}>
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl border border-red-200 bg-white px-3.5 text-sm text-slate-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-red-500/25 dark:bg-[#12060a] dark:text-zinc-200 dark:hover:border-red-500/50 dark:hover:bg-red-950/40 dark:focus-visible:outline-red-400 [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" size={15} />
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-30 min-w-48 rounded-xl border border-red-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-red-500/25 dark:bg-[#0b0408] dark:shadow-[0_12px_32px_rgba(220,38,38,0.2)]">
        {children}
      </div>
    </details>
  );
}

export function DropdownItem({ className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-zinc-200 dark:hover:bg-red-500/15 dark:hover:text-white dark:focus-visible:outline-red-400 ${className}`} type={type} {...props} />;
}
