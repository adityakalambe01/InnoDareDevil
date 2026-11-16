import type { HTMLAttributes } from "react";

type BadgeTone = "neutral" | "purple" | "blue" | "green" | "amber" | "red";
const tones: Record<BadgeTone, string> = {
  neutral: "border-white/10 bg-white/[.05] text-white/70",
  purple: "border-violet-300/20 bg-violet-300/10 text-violet-200",
  blue: "border-sky-300/20 bg-sky-300/10 text-sky-200",
  green: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
  amber: "border-amber-300/20 bg-amber-300/10 text-amber-200",
  red: "border-rose-300/20 bg-rose-300/10 text-rose-200",
};

export function Badge({ tone = "neutral", className = "", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`} {...props} />;
}
