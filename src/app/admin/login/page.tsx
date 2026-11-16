import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { readAdminSession } from "@/lib/auth/session";

export const metadata = { title: "Admin sign in" };

export default async function AdminLoginPage() {
  if (await readAdminSession()) redirect("/admin/dashboard");

  return (
    <main className="grid min-h-screen place-items-center px-6 py-16">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[.025] p-8 shadow-2xl shadow-violet-950/10 sm:p-10">
        <p className="text-xs uppercase tracking-[.22em] text-violet-200">InnoDareDevil</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm leading-6 text-white/55">Use your administrator account to continue.</p>
        <LoginForm />
      </section>
    </main>
  );
}
