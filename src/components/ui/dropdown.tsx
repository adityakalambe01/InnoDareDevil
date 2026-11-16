import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function Dropdown({ label, children, className = "" }: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={`group relative ${className}`}>
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl border border-white/15 bg-white/[.025] px-3.5 text-sm text-white/75 hover:bg-white/[.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" size={15} />
      </summary>
      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-30 min-w-48 rounded-xl border border-white/10 bg-[#17161e] p-1.5 shadow-xl shadow-black/30">
        {children}
      </div>
    </details>
  );
}

export function DropdownItem({ className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`w-full rounded-lg px-3 py-2 text-left text-sm text-white/75 hover:bg-white/[.06] hover:text-white focus-visible:outline-2 focus-visible:outline-violet-300 ${className}`} type={type} {...props} />;
}
