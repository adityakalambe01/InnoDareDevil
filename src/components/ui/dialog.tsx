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
      className="w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#111017] p-0 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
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
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <h2 className="font-medium" id="dialog-title">{title}</h2>
        <button aria-label="Close dialog" className="rounded-lg p-1.5 text-white/55 hover:bg-white/[.07] hover:text-white focus-visible:outline-2 focus-visible:outline-violet-300" onClick={onClose} type="button">
          <X aria-hidden="true" size={18} />
        </button>
      </div>
      <div className="p-5">{children}</div>
      {footer && <div className="flex justify-end gap-3 border-t border-white/10 px-5 py-4">{footer}</div>}
    </dialog>
  );
}
