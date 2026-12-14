import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/admin/logout-button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ToastProvider } from "@/components/ui/toast";
import { readAdminSession } from "@/lib/auth/session";
import type { ReactNode } from "react";

const ADMIN_LINKS = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/system", label: "System" },
];

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  if (!(await readAdminSession())) redirect("/admin/login");

  return (
    <ToastProvider>
      <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors duration-200 dark:bg-[#07090f] dark:text-slate-100">
        <header className="border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-[#07090f]/90 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <Link className="font-semibold tracking-tight text-slate-950 dark:text-white" href="/admin/dashboard">
                InnoDareDevil{" "}
                <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">Admin</span>
              </Link>
              <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300" aria-label="Admin Navigation">
                {ADMIN_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-md px-2.5 py-1 transition hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-2.5">
              <ThemeToggle />
              <LogoutButton />
            </div>
          </div>
        </header>
        <main id="main-content" className="admin-shell mx-auto max-w-7xl px-6 py-10 lg:px-10">{children}</main>
      </div>
    </ToastProvider>
  );
}
