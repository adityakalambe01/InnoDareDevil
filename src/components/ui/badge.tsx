import type { HTMLAttributes } from "react";

type BadgeTone = "neutral" | "purple" | "blue" | "green" | "amber" | "red";
const tones: Record<BadgeTone, string> = {
  neutral: "border-red-200/70 bg-red-50/40 text-slate-700 dark:border-red-500/20 dark:bg-[#12060a] dark:text-zinc-300",
  purple: "border-orange-300/60 bg-orange-50 text-orange-700 dark:border-orange-400/30 dark:bg-orange-500/15 dark:text-orange-300",
  blue: "border-amber-300/60 bg-amber-50 text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300",
  amber: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300",
  red: "border-red-300 bg-red-50 text-red-700 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-300",
};

export function Badge({ tone = "neutral", className = "", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`} {...props} />;
}
