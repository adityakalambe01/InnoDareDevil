"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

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

export function LuciferEmbers({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none overflow-hidden", className)}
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
  );
}

const SIZE_CLASSES = {
  sm: { box: "h-24 w-24", visage: "h-16 w-16", boxPx: 96, visagePx: 64 },
  md: { box: "h-36 w-36", visage: "h-24 w-24", boxPx: 144, visagePx: 96 },
  lg: { box: "h-44 w-44", visage: "h-32 w-32", boxPx: 176, visagePx: 128 },
} as const;

export function LuciferEmblem({
  size = "lg",
  showEmbers = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  showEmbers?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const ringGradId = `luciferRing-${uid}`;
  const hornLeftId = `luciferHornL-${uid}`;
  const hornRightId = `luciferHornR-${uid}`;
  const skullId = `luciferSkull-${uid}`;
  const eyeFireId = `luciferEye-${uid}`;
  const dims = SIZE_CLASSES[size];

  return (
    <div
      style={{ width: dims.boxPx, height: dims.boxPx }}
      className={cn(
        "relative flex shrink-0 items-center justify-center select-none",
        dims.box,
        className
      )}
    >
      {showEmbers && <LuciferEmbers className="absolute inset-0" />}

      {/* Pulsing hellfire aura behind the emblem */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.95, 1.14, 0.98, 1.1, 0.95],
          opacity: [0.55, 0.9, 0.65, 0.85, 0.55],
        }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.52)_0%,rgba(249,115,22,0.26)_45%,transparent_72%)] blur-xl"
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
          <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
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
          stroke={`url(#${ringGradId})`}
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
        width={dims.visagePx}
        height={dims.visagePx}
        style={{ width: dims.visagePx, height: dims.visagePx }}
        animate={{ y: [0, -3, 0, 2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "relative z-10 drop-shadow-[0_0_20px_rgba(220,38,38,0.75)]",
          dims.visage
        )}
      >
        <defs>
          <linearGradient id={hornLeftId} x1="0%" y1="100%" x2="80%" y2="0%">
            <stop offset="0%" stopColor="#2a080d" />
            <stop offset="55%" stopColor="#991b1b" />
            <stop offset="88%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id={hornRightId} x1="100%" y1="100%" x2="20%" y2="0%">
            <stop offset="0%" stopColor="#2a080d" />
            <stop offset="55%" stopColor="#991b1b" />
            <stop offset="88%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id={skullId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1b0a10" />
            <stop offset="60%" stopColor="#0d0508" />
            <stop offset="100%" stopColor="#27090f" />
          </linearGradient>
          <linearGradient id={eyeFireId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>

        {/* Left & Right Sweeping Devil Horns */}
        <motion.path
          d="M52 54 C30 42, 18 22, 24 6 C32 22, 42 32, 62 42 Z"
          fill={`url(#${hornLeftId})`}
          stroke="#ef4444"
          strokeWidth="1.2"
          animate={{ opacity: [0.9, 1, 0.88, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M108 54 C130 42, 142 22, 136 6 C128 22, 118 32, 98 42 Z"
          fill={`url(#${hornRightId})`}
          stroke="#ef4444"
          strokeWidth="1.2"
          animate={{ opacity: [0.9, 1, 0.88, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Side ear-spikes / crown ridges */}
        <path d="M44 66 L26 60 L40 78 Z" fill="#450a0a" stroke="#dc2626" strokeWidth="1" />
        <path d="M116 66 L134 60 L120 78 Z" fill="#450a0a" stroke="#dc2626" strokeWidth="1" />

        {/* Sculpted Devil Face / Obsidian Armor Mask */}
        <path
          d="M80 38 L108 52 L116 78 L104 108 L80 138 L56 108 L44 78 L52 52 Z"
          fill={`url(#${skullId})`}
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
          <path d="M55 74 L74 81 L68 87 L56 82 Z" fill={`url(#${eyeFireId})`} />
          <circle cx="66" cy="80" r="1.7" fill="#fffbeb" />
          <path d="M105 74 L86 81 L92 87 L104 82 Z" fill={`url(#${eyeFireId})`} />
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

export function LuciferFullBody({
  showEmbers = true,
  className,
}: {
  showEmbers?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const wingGradL = `luciferWingL-${uid}`;
  const wingGradR = `luciferWingR-${uid}`;
  const armorGrad = `luciferArmor-${uid}`;
  const hornGrad = `luciferFullHorn-${uid}`;
  const eyeGrad = `luciferFullEye-${uid}`;
  const coreGrad = `luciferCore-${uid}`;
  const flameGrad = `luciferFlame-${uid}`;

  return (
    <div
      className={cn(
        "relative flex h-[22rem] w-full max-w-[30rem] items-center justify-center select-none sm:h-[25rem]",
        className
      )}
    >
      {showEmbers && <LuciferEmbers className="absolute inset-0" />}

      {/* Ominous blood-red & hellfire abyssal aura */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.9, 1.18, 0.94, 1.14, 0.9],
          opacity: [0.55, 0.95, 0.65, 0.9, 0.55],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(185,28,28,0.62)_0%,rgba(234,88,12,0.28)_44%,transparent_72%)] blur-2xl"
      />

      {/* Pulsing hellfire ground vortex */}
      <motion.div
        aria-hidden="true"
        animate={{
          scaleX: [1, 0.72, 0.94, 0.76, 1],
          opacity: [0.75, 0.35, 0.65, 0.4, 0.75],
        }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1 h-5 w-52 rounded-full bg-gradient-to-r from-transparent via-red-600/60 to-transparent blur-md"
      />

      {/* Full-Body Terrifying Flying Demon Lord SVG */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 480 400"
        animate={{ y: [0, -16, -5, -13, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 h-full w-full drop-shadow-[0_0_32px_rgba(220,38,38,0.8)]"
      >
        <defs>
          <linearGradient id={wingGradL} x1="100%" y1="20%" x2="0%" y2="90%">
            <stop offset="0%" stopColor="#090204" />
            <stop offset="45%" stopColor="#450a0a" stopOpacity="0.96" />
            <stop offset="85%" stopColor="#991b1b" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id={wingGradR} x1="0%" y1="20%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#090204" />
            <stop offset="45%" stopColor="#450a0a" stopOpacity="0.96" />
            <stop offset="85%" stopColor="#991b1b" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id={armorGrad} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1c060c" />
            <stop offset="50%" stopColor="#070204" />
            <stop offset="100%" stopColor="#29070d" />
          </linearGradient>
          <linearGradient id={hornGrad} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#1a0407" />
            <stop offset="45%" stopColor="#991b1b" />
            <stop offset="85%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <radialGradient id={eyeGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#fef08a" />
            <stop offset="70%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </radialGradient>
          <radialGradient id={coreGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#fbbf24" />
            <stop offset="70%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#450a0a" />
          </radialGradient>
          <linearGradient id={flameGrad} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#f97316" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rising Hellfire Flames Behind Legs */}
        <motion.path
          d="M170 385 Q185 330 205 358 Q225 305 240 352 Q258 302 276 355 Q296 328 310 385 Z"
          fill={`url(#${flameGrad})`}
          animate={{ scaleY: [0.9, 1.15, 0.95, 1.12, 0.9], opacity: [0.65, 0.95, 0.7, 0.9, 0.65] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 385px" }}
        />

        {/* Massive Left Jagged Bat-Demon Wing */}
        <motion.g
          animate={{
            rotate: [0, -20, 5, -15, 0],
            scaleX: [1, 0.9, 1.04, 0.92, 1],
          }}
          transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "210px 140px" }}
        >
          {/* Upper wing bone spur */}
          <path
            d="M210 135 C155 72, 72 22, 12 42 L26 64 L8 92 C44 108, 48 136, 20 176 C66 164, 92 178, 72 218 C114 196, 146 202, 174 226 C188 192, 198 176, 208 172 Z"
            fill={`url(#${wingGradL})`}
            stroke="#ef4444"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Wing claw-hook at apex */}
          <path d="M84 52 L72 34 L94 46 Z" fill="#fef08a" stroke="#ef4444" strokeWidth="1" />
          {/* Glowing blood-vein wing ribs */}
          <path
            d="M206 142 L20 46 M202 150 L18 94 M198 158 L32 170 M196 166 L80 212"
            stroke="#f97316"
            strokeWidth="1.4"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Massive Right Jagged Bat-Demon Wing */}
        <motion.g
          animate={{
            rotate: [0, 20, -5, 15, 0],
            scaleX: [1, 0.9, 1.04, 0.92, 1],
          }}
          transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "270px 140px" }}
        >
          <path
            d="M270 135 C325 72, 408 22, 468 42 L454 64 L472 92 C436 108, 432 136, 460 176 C414 164, 388 178, 408 218 C366 196, 334 202, 306 226 C292 192, 282 176, 272 172 Z"
            fill={`url(#${wingGradR})`}
            stroke="#ef4444"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Wing claw-hook at apex */}
          <path d="M396 52 L408 34 L386 46 Z" fill="#fef08a" stroke="#ef4444" strokeWidth="1" />
          {/* Glowing blood-vein wing ribs */}
          <path
            d="M274 142 L460 46 M278 150 L462 94 M282 158 L448 170 M284 166 L400 212"
            stroke="#f97316"
            strokeWidth="1.4"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Whip-Like Spiked Demon Tail */}
        <motion.g
          animate={{ rotate: [-7, 9, -7] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 236px" }}
        >
          <path
            d="M240 238 C288 262, 336 278, 356 244 C368 224, 348 202, 334 214"
            fill="none"
            stroke="#dc2626"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <polygon
            points="326,208 352,194 344,224 334,216"
            fill="#ef4444"
            stroke="#fef08a"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Demon Legs & Razor-Taloned Feet */}
        <g>
          {/* Left Thigh & Armored Greave */}
          <path
            d="M220 232 L200 286 L186 336 L206 342 L222 292 L236 240 Z"
            fill={`url(#${armorGrad})`}
            stroke="#ef4444"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Knee Spike */}
          <path d="M200 286 L186 280 L196 298 Z" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.2" />
          {/* Left Razor Talons */}
          <path
            d="M186 336 L168 358 L186 348 L188 364 L198 346 L208 360 L206 342 Z"
            fill="#991b1b"
            stroke="#fb923c"
            strokeWidth="1.3"
          />

          {/* Right Thigh & Armored Greave */}
          <path
            d="M260 232 L280 286 L294 336 L274 342 L258 292 L244 240 Z"
            fill={`url(#${armorGrad})`}
            stroke="#ef4444"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Knee Spike */}
          <path d="M280 286 L294 280 L284 298 Z" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.2" />
          {/* Right Razor Talons */}
          <path
            d="M294 336 L312 358 L294 348 L292 364 L282 346 L272 360 L274 342 Z"
            fill="#991b1b"
            stroke="#fb923c"
            strokeWidth="1.3"
          />
        </g>

        {/* Heavy Infernal Torso & Ribbed Armor */}
        <path
          d="M196 126 L284 126 L268 192 L258 238 L222 238 L212 192 Z"
          fill={`url(#${armorGrad})`}
          stroke="#ef4444"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Jagged Ribcage Plates */}
        <path
          d="M208 148 L240 162 L272 148 M214 172 L240 184 L266 172 M220 196 L240 206 L260 196"
          fill="none"
          stroke="#b91c1c"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Burning Hellfire Furnace Core in Chest */}
        <motion.g
          animate={{ opacity: [0.75, 1, 0.8, 1], scale: [0.94, 1.1, 0.94] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 152px" }}
        >
          <polygon
            points="240,134 254,152 240,170 226,152"
            fill={`url(#${coreGrad})`}
            stroke="#fef08a"
            strokeWidth="1"
          />
        </motion.g>

        {/* Left Spiked Pauldron, Muscular Arm & Reaching Clawed Hand */}
        <motion.g
          animate={{ rotate: [0, 7, 0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "196px 132px" }}
        >
          {/* Spiked Shoulder Armor */}
          <path
            d="M198 118 L158 122 L144 106 L166 144 L198 138 Z"
            fill="#450a0a"
            stroke="#ef4444"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Arm & Forearm */}
          <path
            d="M174 142 L142 178 L122 216 L142 224 L162 188 L192 154 Z"
            fill={`url(#${armorGrad})`}
            stroke="#ef4444"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Spread Razor Clawed Hand */}
          <path
            d="M122 216 L98 238 L116 228 L110 250 L124 234 L128 254 L134 234 L144 246 L142 224 Z"
            fill="#991b1b"
            stroke="#fef08a"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Right Spiked Pauldron, Muscular Arm & Reaching Clawed Hand */}
        <motion.g
          animate={{ rotate: [0, -7, 0, 4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "284px 132px" }}
        >
          {/* Spiked Shoulder Armor */}
          <path
            d="M282 118 L322 122 L336 106 L314 144 L282 138 Z"
            fill="#450a0a"
            stroke="#ef4444"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Arm & Forearm */}
          <path
            d="M306 142 L338 178 L358 216 L338 224 L318 188 L288 154 Z"
            fill={`url(#${armorGrad})`}
            stroke="#ef4444"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Spread Razor Clawed Hand */}
          <path
            d="M358 216 L382 238 L364 228 L370 250 L356 234 L352 254 L346 234 L336 246 L338 224 Z"
            fill="#991b1b"
            stroke="#fef08a"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Terrifying Horned Demon Skull / Head */}
        <g>
          {/* Massive Sweeping Jagged Horns */}
          <path
            d="M216 68 C186 48, 174 20, 184 4 C194 22, 204 38, 226 56 Z"
            fill={`url(#${hornGrad})`}
            stroke="#ef4444"
            strokeWidth="1.4"
          />
          <path
            d="M264 68 C294 48, 306 20, 296 4 C286 22, 276 38, 254 56 Z"
            fill={`url(#${hornGrad})`}
            stroke="#ef4444"
            strokeWidth="1.4"
          />
          {/* Secondary Crown Spikes */}
          <path d="M206 82 L182 70 L202 96 Z" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
          <path d="M274 82 L298 70 L278 96 Z" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />

          {/* Sculpted Skull Mask */}
          <path
            d="M240 48 L266 64 L272 92 L258 118 L240 132 L222 118 L208 92 L214 64 Z"
            fill={`url(#${armorGrad})`}
            stroke="#ef4444"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Deep-Set Angry Brow Ridge */}
          <path
            d="M214 76 L236 88 L240 82 L244 88 L266 76"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hollowed Eye Sockets + Piercing Glowing Demon Eyes */}
          <motion.g
            animate={{
              scaleY: [1, 1, 0.12, 1, 1, 0.78, 1],
              opacity: [0.95, 1, 0.65, 1, 0.95, 1, 0.95],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              times: [0, 0.42, 0.46, 0.5, 0.75, 0.82, 1],
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "240px 88px" }}
          >
            <path d="M217 81 L235 89 L229 95 L218 90 Z" fill={`url(#${eyeGrad})`} />
            <ellipse cx="227" cy="88" rx="1.6" ry="3.2" fill="#090204" />
            <path d="M263 81 L245 89 L251 95 L262 90 Z" fill={`url(#${eyeGrad})`} />
            <ellipse cx="253" cy="88" rx="1.6" ry="3.2" fill="#090204" />
          </motion.g>

          {/* Molten Cheek Cracks */}
          <path
            d="M216 100 L226 108 M264 100 L254 108"
            stroke="#dc2626"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Open Roaring Jaw with Razor Fangs */}
          <path
            d="M224 108 Q240 102 256 108 L252 122 Q240 128 228 122 Z"
            fill="#1f0306"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Upper & Lower Fangs */}
          <path d="M227 108 L230 117 L233 108 Z" fill="#fef2f2" />
          <path d="M236 107 L238 113 L240 107 Z" fill="#fef2f2" />
          <path d="M242 107 L244 113 L246 107 Z" fill="#fef2f2" />
          <path d="M247 108 L250 117 L253 108 Z" fill="#fef2f2" />
          <path d="M231 122 L233 115 L236 123 Z" fill="#fecaca" />
          <path d="M244 123 L247 115 L249 122 Z" fill="#fecaca" />
        </g>
      </motion.svg>
    </div>
  );
}
