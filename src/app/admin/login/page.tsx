import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LoginForm } from "@/components/admin/login-form";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { readAdminSession } from "@/lib/auth/session";

export const metadata = { title: "Admin sign in" };

export default async function AdminLoginPage() {
  await connection();
  if (await readAdminSession()) redirect("/admin/dashboard");

  return (
    <main className="relative grid min-h-screen place-items-center bg-slate-50 px-6 py-16 text-slate-950 dark:bg-[#07090f] dark:text-slate-50">
      <div className="fixed right-6 top-6">
        <ThemeToggle />
      </div>
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-900/5 dark:border-white/10 dark:bg-white/[.025] dark:shadow-violet-950/10 sm:p-10">
        <p className="text-xs uppercase tracking-[.22em] text-indigo-600 dark:text-violet-200">InnoDareDevil</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-white/55">Use your administrator account to continue.</p>
        <LoginForm />
      </section>
    </main>
  );
}
