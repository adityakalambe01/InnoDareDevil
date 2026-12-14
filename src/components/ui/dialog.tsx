"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function Dialog({ open, title, onClose, children, footer }: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingFromProp = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) {
      closingFromProp.current = true;
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      aria-labelledby="dialog-title"
      className="w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-red-200 bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:border-red-500/30 dark:bg-[#0b0408] dark:text-white dark:shadow-[0_0_50px_rgba(220,38,38,0.22)] dark:backdrop:bg-black/80"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}
      onClose={() => {
        if (closingFromProp.current) {
          closingFromProp.current = false;
          return;
        }
        onClose();
      }}
      ref={dialogRef}
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-red-500/20">
        <h2 className="font-semibold tracking-tight" id="dialog-title">{title}</h2>
        <button aria-label="Close dialog" className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-zinc-400 dark:hover:bg-red-500/15 dark:hover:text-white dark:focus-visible:outline-red-400" onClick={onClose} type="button">
          <X aria-hidden="true" size={18} />
        </button>
      </div>
      <div className="p-5">{children}</div>
      {footer && <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4 dark:border-red-500/20">{footer}</div>}
    </dialog>
  );
}
