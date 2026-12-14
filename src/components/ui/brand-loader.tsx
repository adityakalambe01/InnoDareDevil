"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function BrandLoader({ dark = false }: { dark?: boolean }) {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={
        dark
          ? "fixed inset-0 z-[90] grid min-h-screen w-full place-items-center bg-[#07090f] px-6 text-white"
          : "fixed inset-0 z-[90] grid min-h-screen w-full place-items-center bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(79,70,229,0.08),transparent_70%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-6 text-slate-950 dark:bg-[#07090f] dark:bg-none dark:text-white"
      }
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col items-center text-center"
      >
        <div className="relative flex h-16 w-16 items-center justify-center">
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-2xl border-2 border-indigo-500/25 border-t-indigo-600"
          />
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 font-mono text-base font-bold tracking-tight text-white shadow-md">
            ID
          </span>
        </div>

        <div className="mt-5 text-[1.15rem] font-extrabold tracking-[-0.03em]">
          Inno<span className={dark ? "text-indigo-400" : "text-indigo-600 dark:text-indigo-400"}>Dare</span>Devil
        </div>

        <div
          className={
            dark
              ? "mt-3 h-1 w-48 overflow-hidden rounded-full bg-white/10"
              : "mt-3 h-1 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
          }
        >
          <motion.div
            aria-hidden="true"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-500"
          />
        </div>

        <p
          className={
            dark
              ? "mt-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-slate-400"
              : "mt-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400"
          }
        >
          Loading workspace…
        </p>
      </motion.div>
    </main>
  );
}

export function InitialSplashLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = window.sessionStorage.getItem("idd_splash_seen") === "1";

    const delay = reduced || seen ? 120 : 950;
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("idd_splash_seen", "1");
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
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex min-h-screen w-full flex-col items-center justify-center bg-white px-6 text-slate-950 dark:bg-[#07090f] dark:text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-[22px] border-2 border-indigo-500/20 border-t-indigo-400 border-r-emerald-400"
              />
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 font-mono text-xl font-bold tracking-tight text-white shadow-[0_0_32px_rgba(99,102,241,0.45)]">
                ID
              </span>
            </div>

            <div className="mt-6 text-2xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white">
              Inno<span className="text-indigo-600 dark:text-indigo-400">Dare</span>Devil
            </div>
            <p className="mt-1.5 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Dare to Innovate · Build Beyond
            </p>

            <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                aria-hidden="true"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
