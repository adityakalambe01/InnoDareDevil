import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function Dropdown({ label, children, className = "" }: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={`group relative ${className}`}>
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/15 dark:bg-white/[.025] dark:text-white/75 dark:hover:bg-white/[.06] dark:focus-visible:outline-violet-300 [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" size={15} />
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-30 min-w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#17161e] dark:shadow-black/30">
        {children}
      </div>
    </details>
  );
}

export function DropdownItem({ className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-indigo-500 dark:text-white/75 dark:hover:bg-white/[.06] dark:hover:text-white dark:focus-visible:outline-violet-300 ${className}`} type={type} {...props} />;
}
