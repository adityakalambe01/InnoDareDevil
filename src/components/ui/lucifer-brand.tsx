import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function LuciferLogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] border border-red-500/45 bg-gradient-to-br from-[#160509] via-[#2b0810] to-[#0b0205] shadow-[0_0_18px_rgba(220,38,38,0.38)]",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="h-7 w-7 drop-shadow-[0_0_6px_rgba(239,68,68,0.75)]"
      >
        <defs>
          <linearGradient id="luciferMiniHorn" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="65%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        {/* Devil Horns */}
        <path
          d="M11 12 C6 9, 4 5, 6 2 C8 5, 10 7, 14 10 Z"
          fill="url(#luciferMiniHorn)"
        />
        <path
          d="M25 12 C30 9, 32 5, 30 2 C28 5, 26 7, 22 10 Z"
          fill="url(#luciferMiniHorn)"
        />
        {/* Sculpted Devil Crest */}
        <path
          d="M18 9 L25 13 L27 20 L23 27 L18 32 L13 27 L9 20 L11 13 Z"
          fill="#0d0306"
          stroke="#ef4444"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Glowing Evil Eyes */}
        <path d="M12 17.5 L16.5 19.5 L15 21 L12.2 19.8 Z" fill="#fbbf24" />
        <path d="M24 17.5 L19.5 19.5 L21 21 L23.8 19.8 Z" fill="#fbbf24" />
        {/* Third-eye ember */}
        <path d="M18 11.5 L19.5 14 L18 16.5 L16.5 14 Z" fill="#f97316" />
      </svg>
    </span>
  );
}

export function LuciferWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-extrabold tracking-[-0.03em]", className)}>
      Inno
      <span className="bg-gradient-to-r from-red-500 via-orange-400 to-red-600 bg-clip-text text-transparent">
        Dare
      </span>
      <span className="text-red-500">Devil</span>
    </span>
  );
}

export function LuciferPageHero({
  eyebrow,
  title,
  accentTitle,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="lucifer-hero-glow py-16 text-white md:py-22">
      {/* Subtle atmospheric devil sigil watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 text-red-500/[0.07] md:right-10 md:h-96 md:w-96"
      >
        <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6" />
        <polygon
          points="100,180 38,58 176,128 24,128 162,58"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      <div className="relative mx-auto max-w-[1260px] px-6">
        <span className="eyebrow-line eyebrow-crimson-dark">{eyebrow}</span>
        <h1 className="mt-4 max-w-[820px] text-[2.4rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-white sm:text-[3.2rem]">
          {title}
          {accentTitle ? (
            <>
              {" "}
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                {accentTitle}
              </span>
            </>
          ) : null}
        </h1>
        {description ? (
          <p className="mt-4 max-w-[680px] text-[1.04rem] leading-[1.7] text-zinc-300">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}
