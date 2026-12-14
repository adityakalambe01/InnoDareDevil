import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LoginForm } from "@/components/admin/login-form";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LuciferLogoMark, LuciferWordmark } from "@/components/ui/lucifer-brand";
import { readAdminSession } from "@/lib/auth/session";

export const metadata = { title: "Admin sign in" };

export default async function AdminLoginPage() {
  await connection();
  if (await readAdminSession()) redirect("/admin/dashboard");

  return (
    <main className="relative grid min-h-screen place-items-center bg-slate-50 px-6 py-16 text-slate-950 dark:bg-[radial-gradient(circle_at_50%_30%,rgba(185,28,28,0.22),transparent_55%),#050205] dark:text-zinc-50">
      <div className="fixed right-6 top-6">
        <ThemeToggle />
      </div>
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-900/5 dark:border-red-500/25 dark:bg-[#0b0408] dark:shadow-[0_0_50px_rgba(220,38,38,0.16)] sm:p-10">
        <div className="flex items-center gap-2.5">
          <LuciferLogoMark className="h-8 w-8 rounded-lg" />
          <LuciferWordmark className="text-sm uppercase tracking-[.14em]" />
        </div>
        <h1 className="mt-4 text-3xl font-medium tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-white/55">Use your administrator account to continue.</p>
        <LoginForm />
      </section>
    </main>
  );
}
