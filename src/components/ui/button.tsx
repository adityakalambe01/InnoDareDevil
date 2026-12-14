import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "primary-button border border-red-500/40 bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-[0_0_18px_rgba(220,38,38,0.3)] hover:from-red-500 hover:to-orange-500",
  secondary: "secondary-button border border-red-200 bg-white text-slate-800 hover:bg-red-50 dark:border-red-500/25 dark:bg-[#12060a] dark:text-zinc-100 dark:hover:border-red-500/50 dark:hover:bg-red-950/40",
  ghost: "text-slate-700 hover:bg-red-50 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-red-500/10 dark:hover:text-white",
  danger: "border border-rose-500/30 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-200 dark:hover:bg-rose-400/15",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-5 text-sm",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
