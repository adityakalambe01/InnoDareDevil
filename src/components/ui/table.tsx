import type { HTMLAttributes, TableHTMLAttributes } from "react";

export function TableFrame({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`overflow-x-auto rounded-2xl border border-slate-200 dark:border-red-500/20 dark:bg-[#0b0408] ${className}`} {...props} />;
}

export function Table({ className = "", ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return <table className={`w-full border-collapse text-left text-sm ${className}`} {...props} />;
}

export function TableHead({ className = "", ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={`bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-[#13070d] dark:text-red-300/75 ${className}`} {...props} />;
}

export function TableBody({ className = "", ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={`divide-y divide-slate-200 dark:divide-red-500/15 ${className}`} {...props} />;
}

export function TableRow({ className = "", ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={`transition-colors hover:bg-red-50/50 dark:hover:bg-red-500/[.06] ${className}`} {...props} />;
}

export function TableCell({ className = "", ...props }: HTMLAttributes<HTMLTableCellElement>) {
  return <td className={`px-4 py-3.5 ${className}`} {...props} />;
}

export function TableHeaderCell({ className = "", ...props }: HTMLAttributes<HTMLTableCellElement>) {
  return <th className={`px-4 py-3.5 font-medium ${className}`} scope="col" {...props} />;
}
