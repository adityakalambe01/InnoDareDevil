"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"], input[type="range"], [data-cursor="pointer"]';

const NATIVE_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="range"]), textarea, select, [contenteditable="true"]';

const FINE_POINTER_QUERY = "(pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

/**
 * Custom devil-horned pointer cursor for fine-pointer desktop devices.
 * Tracks pointer coordinates directly via DOM transforms to avoid React re-renders.
 */
export function DevilCursor() {
  const pathname = usePathname();
  const isDisabledRoute = pathname?.startsWith("/admin") ?? false;
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
  const enabled = !isDisabledRoute && isFinePointer;

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("devil-cursor-active", enabled);
    return () => {
      document.documentElement.classList.remove("devil-cursor-active");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const cursorEl = cursorRef.current;
    const auraEl = auraRef.current;
    const svgEl = svgRef.current;
    if (!cursorEl || !auraEl || !svgEl) return;

    let visible = false;
    let hovering = false;
    let pressed = false;
    let hiddenForInput = false;
    let targetX = -100;
    let targetY = -100;
    let auraX = -100;
    let auraY = -100;
    let rafId = 0;

    const syncVisualState = () => {
      const show = visible && !hiddenForInput;
      cursorEl.style.opacity = show ? "1" : "0";
      auraEl.style.opacity = show ? (hovering ? "0.95" : "0.45") : "0";

      const scale = pressed ? 0.84 : hovering ? 1.16 : 1;
      svgEl.style.transform = `scale(${scale})`;
      svgEl.dataset.hover = hovering ? "true" : "false";
      auraEl.dataset.hover = hovering ? "true" : "false";
      auraEl.dataset.pressed = pressed ? "true" : "false";
    };

    const tick = () => {
      // Smoothly ease the ember aura toward the pointer tip.
      auraX += (targetX - auraX) * 0.22;
      auraY += (targetY - auraY) * 0.22;
      auraEl.style.transform = `translate3d(${auraX}px, ${auraY}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;
      cursorEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!visible) {
        visible = true;
        auraX = targetX;
        auraY = targetY;
      }

      const target = e.target as Element | null;
      hiddenForInput = Boolean(target?.closest(NATIVE_INPUT_SELECTOR));
      hovering = !hiddenForInput && Boolean(target?.closest(INTERACTIVE_SELECTOR));
      syncVisualState();
    };

    const onPointerDown = () => {
      pressed = true;
      syncVisualState();
    };

    const onPointerUp = () => {
      pressed = false;
      syncVisualState();
    };

    const onMouseLeave = () => {
      visible = false;
      pressed = false;
      syncVisualState();
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* Trailing hellfire ember aura */}
      <div
        ref={auraRef}
        className="devil-cursor-aura fixed top-0 left-0 -ml-4 -mt-4 h-8 w-8 rounded-full opacity-0 transition-[opacity,width,height,margin] duration-200 will-change-transform"
      />

      {/* Sharp devil-horned pointer */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px] opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <svg
          ref={svgRef}
          width="30"
          height="32"
          viewBox="0 0 30 32"
          fill="none"
          className="devil-cursor-svg origin-[3px_3px] transition-transform duration-150 ease-out"
        >
          <defs>
            <linearGradient id="devilCursorHorn" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="55%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <linearGradient id="devilCursorBody" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#1b060b" />
              <stop offset="65%" stopColor="#3b0712" />
              <stop offset="100%" stopColor="#090204" />
            </linearGradient>
            <linearGradient id="devilCursorEdge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="45%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>

          {/* Left & Right Devil Horns flaring from the pointer crown */}
          <path
            d="M8.5 9.5 C4.5 7, 2.5 3.8, 3.8 1.5 C5.6 3.5, 7.8 5.4, 11.4 7.6 Z"
            fill="url(#devilCursorHorn)"
          />
          <path
            d="M14.2 6.8 C15.2 3.2, 18.2 1.2, 20.6 1.5 C19.2 3.8, 17.6 5.8, 15.8 8.8 Z"
            fill="url(#devilCursorHorn)"
          />

          {/* Main razor pointer silhouette (tip at 3,3) */}
          <path
            d="M3 3 L23.5 14.2 L14.5 16.8 L10.8 25.8 Z"
            fill="url(#devilCursorBody)"
            stroke="url(#devilCursorEdge)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Inner glowing ember core / devil eye */}
          <path
            d="M8.2 9.8 L14.2 13.6 L11.5 14.5 L10.2 17.2 Z"
            fill="#fbbf24"
            opacity="0.92"
          />
          <circle cx="3.3" cy="3.3" r="1.2" fill="#fde68a" />
        </svg>
      </div>
    </div>
  );
}
