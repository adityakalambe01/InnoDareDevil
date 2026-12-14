"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface EmberSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const EMBERS: EmberSpec[] = [
  { id: 1, left: "14%", size: 4, duration: 3.1, delay: 0.0, driftX: 18 },
  { id: 2, left: "24%", size: 3, duration: 2.6, delay: 0.5, driftX: -14 },
  { id: 3, left: "35%", size: 5, duration: 3.4, delay: 0.2, driftX: 22 },
  { id: 4, left: "46%", size: 3, duration: 2.4, delay: 0.8, driftX: -16 },
  { id: 5, left: "54%", size: 4, duration: 2.9, delay: 0.3, driftX: 15 },
  { id: 6, left: "63%", size: 5, duration: 3.2, delay: 0.6, driftX: -20 },
  { id: 7, left: "72%", size: 3, duration: 2.5, delay: 0.1, driftX: 12 },
  { id: 8, left: "82%", size: 4, duration: 3.0, delay: 0.7, driftX: -18 },
  { id: 9, left: "41%", size: 3, duration: 2.2, delay: 1.1, driftX: 10 },
  { id: 10, left: "59%", size: 4, duration: 2.7, delay: 0.9, driftX: -12 },
];

function LuciferDevilEmblem() {
  return (
    <div className="relative flex h-44 w-44 items-center justify-center select-none">
      {/* Pulsing hellfire aura behind the emblem */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.95, 1.14, 0.98, 1.1, 0.95],
          opacity: [0.55, 0.9, 0.65, 0.85, 0.55],
        }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.55)_0%,rgba(249,115,22,0.28)_45%,transparent_72%)] blur-xl"
      />

      {/* Outer counter-clockwise arcane sigil ring */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 h-full w-full drop-shadow-[0_0_12px_rgba(239,68,68,0.55)]"
      >
        <defs>
          <linearGradient id="luciferRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#f97316" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#991b1b" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="url(#luciferRingGrad)"
          strokeWidth="1.4"
          strokeDasharray="10 6 3 6"
        />
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke="rgba(239,68,68,0.35)"
          strokeWidth="1"
        />
        {/* 12 cardinal/occult ticks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          return (
            <line
              key={i}
              x1="100"
              y1="6"
              x2="100"
              y2={i % 3 === 0 ? "16" : "12"}
              stroke={i % 3 === 0 ? "#fb923c" : "#ef4444"}
              strokeWidth={i % 3 === 0 ? "2" : "1.2"}
              strokeLinecap="round"
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}
      </motion.svg>

      {/* Inner clockwise inverted pentagram sigil */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] opacity-55"
      >
        <polygon
          points="100,180 38,58 176,128 24,128 162,58"
          fill="none"
          stroke="#dc2626"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Living Lucifer Devil Visage */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        animate={{ y: [0, -3, 0, 2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 h-32 w-32 drop-shadow-[0_0_20px_rgba(220,38,38,0.75)]"
      >
        <defs>
          <linearGradient id="hornLeftGrad" x1="0%" y1="100%" x2="80%" y2="0%">
            <stop offset="0%" stopColor="#2a080d" />
            <stop offset="55%" stopColor="#991b1b" />
            <stop offset="88%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id="hornRightGrad" x1="100%" y1="100%" x2="20%" y2="0%">
            <stop offset="0%" stopColor="#2a080d" />
            <stop offset="55%" stopColor="#991b1b" />
            <stop offset="88%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id="skullGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1b0a10" />
            <stop offset="60%" stopColor="#0d0508" />
            <stop offset="100%" stopColor="#27090f" />
          </linearGradient>
          <linearGradient id="eyeFireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>

        {/* Left & Right Sweeping Devil Horns */}
        <motion.path
          d="M52 54 C30 42, 18 22, 24 6 C32 22, 42 32, 62 42 Z"
          fill="url(#hornLeftGrad)"
          stroke="#ef4444"
          strokeWidth="1.2"
          animate={{ opacity: [0.9, 1, 0.88, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M108 54 C130 42, 142 22, 136 6 C128 22, 118 32, 98 42 Z"
          fill="url(#hornRightGrad)"
          stroke="#ef4444"
          strokeWidth="1.2"
          animate={{ opacity: [0.9, 1, 0.88, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Side ear-spikes / crown ridges */}
        <path
          d="M44 66 L26 60 L40 78 Z"
          fill="#450a0a"
          stroke="#dc2626"
          strokeWidth="1"
        />
        <path
          d="M116 66 L134 60 L120 78 Z"
          fill="#450a0a"
          stroke="#dc2626"
          strokeWidth="1"
        />

        {/* Sculpted Devil Face / Obsidian Armor Mask */}
        <path
          d="M80 38 L108 52 L116 78 L104 108 L80 138 L56 108 L44 78 L52 52 Z"
          fill="url(#skullGrad)"
          stroke="#ef4444"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Forehead Lucifer Crown / Third-Eye Sigil */}
        <motion.path
          d="M80 46 L86 58 L80 68 L74 58 Z"
          fill="#f97316"
          animate={{ opacity: [0.45, 1, 0.55, 1], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "80px 57px" }}
        />

        {/* Menacing Brow Ridge */}
        <path
          d="M52 66 L76 76 L80 72 L84 76 L108 66"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Live Glowing Evil Eyes (blinking & flaring) */}
        <motion.g
          animate={{
            scaleY: [1, 1, 0.14, 1, 1, 0.85, 1],
            opacity: [0.92, 1, 0.7, 1, 0.95, 1, 0.92],
          }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            times: [0, 0.42, 0.46, 0.5, 0.75, 0.82, 1],
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "80px 80px" }}
        >
          {/* Left evil eye */}
          <path
            d="M55 74 L74 81 L68 87 L56 82 Z"
            fill="url(#eyeFireGrad)"
          />
          <circle cx="66" cy="80" r="1.7" fill="#fffbeb" />

          {/* Right evil eye */}
          <path
            d="M105 74 L86 81 L92 87 L104 82 Z"
            fill="url(#eyeFireGrad)"
          />
          <circle cx="94" cy="80" r="1.7" fill="#fffbeb" />
        </motion.g>

        {/* Cheekbone Scar / Molten Cracks */}
        <path
          d="M54 90 L66 100 M106 90 L94 100"
          stroke="#991b1b"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Sinister Grin & Fangs */}
        <path
          d="M64 108 Q80 118 96 108"
          fill="none"
          stroke="#ef4444"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M68 110 L71 117 L74 111 Z" fill="#fef2f2" />
        <path d="M92 110 L89 117 L86 111 Z" fill="#fef2f2" />

        {/* Pointed Devil Beard / Chin Spike */}
        <path
          d="M74 126 L80 144 L86 126"
          fill="#450a0a"
          stroke="#ef4444"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}

function LuciferLoaderContent({
  statusText,
  progressMode,
}: {
  statusText: string;
  progressMode: "indeterminate" | "splash";
}) {
  return (
    <div className="relative flex w-full max-w-md flex-col items-center text-center">
      {/* Rising hellfire embers */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {EMBERS.map((ember) => (
          <motion.span
            key={ember.id}
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
            }}
            initial={{ bottom: "-4%", opacity: 0, x: 0 }}
            animate={{
              bottom: ["0%", "78%"],
              opacity: [0, 0.95, 0.7, 0],
              x: [0, ember.driftX, -ember.driftX * 0.5, ember.driftX * 0.8],
            }}
            transition={{
              duration: ember.duration,
              delay: ember.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute rounded-full bg-gradient-to-t from-red-600 via-orange-400 to-amber-200 shadow-[0_0_10px_rgba(249,115,22,0.9)]"
          />
        ))}
      </div>

      <LuciferDevilEmblem />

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
    const seen = window.sessionStorage.getItem("idd_splash_seen") === "1";

    const delay = reduced ? 120 : seen ? 420 : 1650;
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
