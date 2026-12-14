"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";

type ToastTone = "success" | "error" | "info";
type ToastRecord = { id: string; message: string; tone: ToastTone };
type ToastContextValue = { notify: (message: string, tone?: ToastTone) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const reducedMotion = useReducedMotion();

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    setToasts((items) => items.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback((message: string, tone: ToastTone = "info") => {
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    setToasts((items) => [...items.slice(-3), { id, message, tone }]);
    timers.current.set(id, setTimeout(() => dismiss(id), 5000));
  }, [dismiss]);

  useEffect(() => () => {
    for (const timer of timers.current.values()) clearTimeout(timer);
    timers.current.clear();
  }, []);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[min(24rem,calc(100vw-2.5rem))] flex-col gap-3" aria-live="polite" aria-relevant="additions text">
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon = toast.tone === "success" ? CircleCheck : toast.tone === "error" ? CircleAlert : Info;
            return (
              <motion.div
                key={toast.id}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                className="pointer-events-auto flex items-start gap-3 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm shadow-xl shadow-slate-900/10 dark:border-red-500/30 dark:bg-[#0b0408] dark:shadow-[0_12px_32px_rgba(220,38,38,0.22)]"
                role={toast.tone === "error" ? "alert" : "status"}
              >
                <Icon aria-hidden="true" className={toast.tone === "error" ? "mt-0.5 text-red-600 dark:text-red-400" : toast.tone === "success" ? "mt-0.5 text-emerald-600 dark:text-emerald-300" : "mt-0.5 text-orange-600 dark:text-orange-300"} size={18} />
                <p className="flex-1 leading-5 text-slate-800 dark:text-zinc-100">{toast.message}</p>
                <button aria-label="Dismiss notification" className="rounded p-0.5 text-slate-400 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-zinc-400 dark:hover:text-white dark:focus-visible:outline-red-400" onClick={() => dismiss(toast.id)}>
                  <X aria-hidden="true" size={16} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider.");
  return context;
}
