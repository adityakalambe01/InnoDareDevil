"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function subscribe(callback: () => void) {
  window.addEventListener("idd-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("idd-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): boolean {
  const stored = window.localStorage.getItem("idd_theme");
  return stored ? stored === "dark" : true;
}

function getServerSnapshot(): boolean {
  return true;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    window.localStorage.setItem("idd_theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
    window.dispatchEvent(new Event("idd-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-red-200 bg-white text-slate-700 transition hover:border-red-400 hover:bg-red-50 hover:text-red-700 dark:border-red-500/25 dark:bg-[#12060a] dark:text-zinc-200 dark:hover:border-red-500/55 dark:hover:bg-red-950/40"
    >
      {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
