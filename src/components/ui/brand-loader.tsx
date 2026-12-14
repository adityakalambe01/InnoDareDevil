"use client";

import { motion } from "framer-motion";

export function BrandLoader({ dark = false }: { dark?: boolean }) {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={
        dark
          ? "grid min-h-[75vh] place-items-center bg-[#07090f] px-6 text-white"
          : "grid min-h-[75vh] place-items-center bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(79,70,229,0.08),transparent_70%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-6 text-slate-950"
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
          Inno<span className={dark ? "text-indigo-400" : "text-indigo-600"}>Dare</span>Devil
        </div>

        <div
          className={
            dark
              ? "mt-3 h-1 w-44 overflow-hidden rounded-full bg-white/10"
              : "mt-3 h-1 w-44 overflow-hidden rounded-full bg-slate-200"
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
              : "mt-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-slate-500"
          }
        >
          Loading workspace…
        </p>
      </motion.div>
    </main>
  );
}
