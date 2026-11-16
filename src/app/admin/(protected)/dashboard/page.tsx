import { requireAdmin } from "@/lib/auth/permissions";
import Link from "next/link";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const admin = await requireAdmin("dashboard:read");

  return (
    <section>
      <p className="text-xs uppercase tracking-[.22em] text-violet-200">Administration</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight">Welcome, {admin.name}</h1>
      <p className="mt-4 max-w-2xl text-white/60">
        Your secure admin workspace is ready. Content management modules will be added in their planned phases.
      </p>
      {admin.permissions.includes("inquiries:read") && <Link className="secondary-button mt-6 inline-flex rounded-xl px-4 py-3 text-sm font-medium" href="/admin/inquiries">Project inquiries →</Link>}
    </section>
  );
}
