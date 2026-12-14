"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // The route clears the cookie before attempting its database revocation.
    } finally {
      router.replace("/admin/login");
      router.refresh();
      setPending(false);
    }
  }

  return (
    <button className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 dark:border-white/15 dark:text-white/70 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white" disabled={pending} onClick={logout}>
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
