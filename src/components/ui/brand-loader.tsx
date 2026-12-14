"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuciferEmblem, LuciferEmbers } from "@/components/ui/lucifer-emblem";

function LuciferLoaderContent({
  statusText,
  progressMode,
}: {
  statusText: string;
  progressMode: "indeterminate" | "splash";
}) {
  return (
    <div className="relative flex w-full max-w-md flex-col items-center text-center">
      <LuciferEmbers className="fixed inset-0" />

      <LuciferEmblem size="lg" />

      {/* Brand Title */}
      <div className="mt-4 text-2xl font-black tracking-[-0.03em] text-white sm:text-[1.75rem]">
        Inno
        <span className="bg-gradient-to-r from-red-500 via-orange-400 to-red-600 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(239,68,68,0.55)]">
          Dare
        </span>
        Devil
      </div>

      <p className="mt-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-red-300/80">
        Lucifer Engine · Dare to Build Beyond
      </p>

      {/* Molten Hellfire Progress Bar */}
      <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full border border-red-500/25 bg-[#12070a] p-[1px] shadow-[0_0_20px_rgba(220,38,38,0.2)]">
        {progressMode === "splash" ? (
          <motion.div
            aria-hidden="true"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-red-800 via-red-500 to-amber-400 shadow-[0_0_14px_rgba(239,68,68,0.9)]"
          />
        ) : (
          <motion.div
            aria-hidden="true"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-red-800 via-red-500 to-amber-400 shadow-[0_0_14px_rgba(239,68,68,0.9)]"
          />
        )}
      </div>

      <motion.p
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-zinc-400"
      >
        {statusText}
      </motion.p>
    </div>
  );
}

const INFERNAL_BACKDROP =
  "fixed inset-0 z-[90] grid min-h-screen w-full place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_42%,rgba(185,28,28,0.24),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(249,115,22,0.16),transparent_55%),linear-gradient(180deg,#050205_0%,#0b0408_55%,#040204_100%)] px-6 text-white";

export function BrandLoader({ dark: _dark = false }: { dark?: boolean }) {
  void _dark;
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={INFERNAL_BACKDROP}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <LuciferLoaderContent
          statusText="Summoning workspace…"
          progressMode="indeterminate"
        />
      </motion.div>
    </main>
  );
}

export function InitialSplashLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 150 : 1650;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, delay);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="idd-initial-splash"
          role="status"
          aria-live="polite"
          aria-label="Loading InnoDareDevil"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_42%,rgba(185,28,28,0.26),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(249,115,22,0.18),transparent_55%),linear-gradient(180deg,#050205_0%,#0b0408_55%,#040204_100%)] px-6 text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <LuciferLoaderContent
              statusText="Igniting core systems…"
              progressMode="splash"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
