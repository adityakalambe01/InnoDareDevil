import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/admin/logout-button";
import { ToastProvider } from "@/components/ui/toast";
import { readAdminSession } from "@/lib/auth/session";
import type { ReactNode } from "react";

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  if (!await readAdminSession()) redirect("/admin/login");

  return (
    <ToastProvider>
      <div className="min-h-screen">
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 lg:px-10">
          <Link className="font-semibold tracking-tight" href="/admin/dashboard">InnoDareDevil <span className="ml-2 text-xs font-normal text-white/45">Admin</span></Link>
          <LogoutButton />
        </header>
        <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">{children}</main>
      </div>
    </ToastProvider>
  );
}
