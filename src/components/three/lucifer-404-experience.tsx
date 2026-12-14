"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Flame } from "lucide-react";
import { LuciferAudioEngine } from "@/components/three/lucifer-audio";
import { LuciferLogoMark, LuciferWordmark } from "@/components/ui/lucifer-brand";
import { LuciferEmblem } from "@/components/ui/lucifer-emblem";

export function Lucifer404Experience() {
  const [soundOn, setSoundOn] = useState(false);
  const [abyssMessage, setAbyssMessage] = useState(false);
  const audioRef = useRef<LuciferAudioEngine | null>(null);

  useEffect(() => {
    const engine = new LuciferAudioEngine();
    audioRef.current = engine;
    return () => {
      engine.dispose();
    };
  }, []);

  const handleToggleSound = useCallback(() => {
    const engine = audioRef.current;
    if (!engine) return;
    const next = engine.toggle();
    setSoundOn(next);
  }, []);

  const handleDescendIntoHell = useCallback(() => {
    setAbyssMessage(true);
    audioRef.current?.triggerHellRoar();
    audioRef.current?.triggerWingSpread();
    audioRef.current?.triggerShockwave();
    audioRef.current?.triggerThunder();
  }, []);

  return (
    <main className="lucifer-hero-glow relative grid min-h-screen w-full place-items-center overflow-hidden bg-white px-6 py-12 text-center text-slate-950 dark:bg-[#050205] dark:text-zinc-100 select-none">
      {/* Subtle Atmospheric Devil Sigil Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 text-red-500/[0.07] sm:h-[28rem] sm:w-[28rem]"
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
        <polygon
          points="100,180 38,58 176,128 24,128 162,58"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      {/* Floating Sound Toggle (No Header) */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-label={soundOn ? "Mute demonic ambience" : "Enable demonic ambience"}
        className="fixed right-6 top-6 z-20 inline-flex h-9 items-center gap-2 rounded-full border border-red-300 bg-white/85 px-3.5 font-mono text-[0.72rem] font-semibold uppercase tracking-wider text-slate-800 backdrop-blur-md transition hover:border-red-500 hover:bg-red-50 dark:border-red-500/35 dark:bg-black/60 dark:text-zinc-200 dark:hover:border-red-400 dark:hover:bg-red-950/60"
      >
        {soundOn ? (
          <>
            <Volume2 className="h-3.5 w-3.5 text-red-500 dark:text-red-400" />
            Sound On
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400" />
            Sound Off
          </>
        )}
      </button>

      {/* Center Brand, Devil Icon & Cinematic 404 Content */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center"
      >
        <Link href="/" className="mb-3 flex items-center gap-2.5">
          <LuciferLogoMark className="h-9 w-9 rounded-xl" />
          <LuciferWordmark className="text-lg text-slate-950 dark:text-white" />
        </Link>

        <div
          onClick={handleDescendIntoHell}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleDescendIntoHell();
          }}
          aria-label="Summon Lucifer roar"
          className="cursor-pointer"
        >
          <LuciferEmblem size="md" showEmbers className="mb-3" />
        </div>

        <div
          style={{
            fontSize: "clamp(4.5rem, 12vw, 7.5rem)",
            filter: "drop-shadow(0 0 32px rgba(220, 38, 38, 0.55))",
          }}
          className="bg-gradient-to-b from-red-600 via-red-500 to-amber-500 bg-clip-text font-mono font-black leading-none tracking-[-0.06em] text-transparent dark:from-white dark:via-red-300 dark:to-red-700"
        >
          404
        </div>

        <p
          style={{ letterSpacing: "0.34em" }}
          className="mt-2 font-mono text-xs font-bold uppercase text-red-600 dark:text-red-400 sm:text-sm"
        >
          YOU HAVE LOST YOUR WAY.
        </p>

        <h1 className="mt-4 text-2xl font-extrabold uppercase tracking-[0.04em] text-slate-950 dark:text-white sm:text-4xl">
          &ldquo;EVEN THE DEVIL CAN&apos;T FIND THIS PAGE.&rdquo;
        </h1>

        <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-base">
          The page you seek has vanished into the depths of the underworld. There is nothing here
          for you.
        </p>

        {abyssMessage && (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-orange-600 dark:text-orange-300"
          >
            <Flame className="mr-1.5 inline h-3.5 w-3.5 text-red-500" />
            The gates of the underworld echo in response.
          </motion.p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            style={{
              minHeight: 48,
              paddingLeft: 28,
              paddingRight: 28,
              letterSpacing: "0.16em",
              background: "linear-gradient(90deg, #b91c1c 0%, #dc2626 50%, #ea580c 100%)",
              boxShadow: "0 0 28px rgba(220, 38, 38, 0.5)",
            }}
            className="inline-flex h-12 items-center justify-center rounded-[12px] border border-red-400/40 px-7 font-mono text-xs font-bold uppercase text-white transition hover:-translate-y-0.5 hover:brightness-110"
          >
            RETURN TO THE LIVING WORLD
          </Link>

          <button
            type="button"
            onClick={handleDescendIntoHell}
            style={{
              minHeight: 48,
              paddingLeft: 28,
              paddingRight: 28,
              letterSpacing: "0.16em",
              backgroundColor: "#12060a",
              borderColor: "rgba(239, 68, 68, 0.5)",
              boxShadow: "0 0 20px rgba(220, 38, 38, 0.22)",
            }}
            className="inline-flex h-12 items-center justify-center rounded-[12px] border px-7 font-mono text-xs font-bold uppercase text-red-200 transition hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-950/70 hover:text-white"
          >
            DESCEND INTO HELL
          </button>
        </div>
      </motion.section>
    </main>
  );
}
