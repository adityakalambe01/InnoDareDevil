import { forwardRef, type InputHTMLAttributes } from "react";

const fieldClassName = "min-h-11 w-full rounded-xl border border-white/15 bg-white/[.035] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-300/20 disabled:cursor-not-allowed disabled:opacity-50";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className = "", ...props }, ref) {
    return <input ref={ref} className={`${fieldClassName} ${className}`} {...props} />;
  },
);

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className = "", ...props }, ref) {
    return <textarea ref={ref} className={`${fieldClassName} min-h-32 resize-y ${className}`} {...props} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className = "", children, ...props }, ref) {
    return (
      <select ref={ref} className={`${fieldClassName} ${className}`} {...props}>
        {children}
      </select>
    );
  },
);
