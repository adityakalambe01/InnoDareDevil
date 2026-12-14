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
      className="w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm dark:border-white/10 dark:bg-[#111017] dark:text-white dark:backdrop:bg-black/70"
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
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
        <h2 className="font-medium" id="dialog-title">{title}</h2>
        <button aria-label="Close dialog" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-indigo-500 dark:text-white/55 dark:hover:bg-white/[.07] dark:hover:text-white dark:focus-visible:outline-violet-300" onClick={onClose} type="button">
          <X aria-hidden="true" size={18} />
        </button>
      </div>
      <div className="p-5">{children}</div>
      {footer && <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4 dark:border-white/10">{footer}</div>}
    </dialog>
  );
}
