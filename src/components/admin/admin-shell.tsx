"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Layers,
  Menu,
  Package,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LogoutButton } from "@/components/admin/logout-button";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/services", label: "Services", icon: Layers },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/portfolio", label: "Portfolio", icon: FolderKanban },
      { href: "/admin/blog", label: "Blog & Insights", icon: FileText },
      { href: "/admin/content", label: "FAQs & Careers", icon: Briefcase },
    ],
  },
  {
    label: "Platform",
    items: [{ href: "/admin/system", label: "System & RBAC", icon: Settings }],
  },
];

export function AdminShell({
  adminName,
  adminEmail,
  children,
}: {
  adminName: string;
  adminEmail: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentTitle =
    NAV_GROUPS.flatMap((g) => g.items).find((item) => pathname.startsWith(item.href))?.label ??
    "Console";

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-950 transition-colors duration-200 dark:bg-[#07090f] dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-white/10 dark:bg-[#0b0e16] lg:flex">
        <div className="flex h-14 items-center justify-between border-b border-slate-200 px-5 dark:border-white/10">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950 font-mono text-xs font-bold text-white dark:bg-red-600">
              ID
            </span>
            <span className="text-sm font-bold text-slate-950 dark:text-white">
              Inno<span className="text-indigo-600 dark:text-indigo-400">Dare</span>
              <span className="text-red-600 dark:text-red-400">Devil</span>
            </span>
          </Link>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            Admin
          </span>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Admin Sidebar">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="mb-2 px-3 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        active
                          ? "bg-slate-900 text-white shadow-2xs dark:bg-white/10 dark:text-white"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-4 dark:border-white/10">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="truncate text-xs font-semibold text-slate-950 dark:text-white">
              {adminName}
            </div>
            <div className="truncate font-mono text-[0.7rem] text-slate-500 dark:text-slate-400">
              {adminEmail}
            </div>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              View Live Website
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 flex-col border-r border-slate-200 bg-white dark:border-white/10 dark:bg-[#0b0e16]">
            <div className="flex h-14 items-center justify-between border-b border-slate-200 px-5 dark:border-white/10">
              <span className="text-sm font-bold">InnoDareDevil Admin</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 space-y-5 overflow-y-auto p-3">
              {NAV_GROUPS.map((group) => (
                <div key={group.label}>
                  <div className="mb-1.5 px-3 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-slate-400">
                    {group.label}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                            active
                              ? "bg-slate-900 text-white dark:bg-white/10 dark:text-white"
                              : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.06]"
                          )}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-sm dark:border-white/10 dark:bg-[#07090f]/90 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400 dark:text-slate-500">Admin</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="font-semibold text-slate-950 dark:text-white">{currentTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <LogoutButton />
          </div>
        </header>

        <main id="main-content" className="admin-shell flex-1 px-4 py-7 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
