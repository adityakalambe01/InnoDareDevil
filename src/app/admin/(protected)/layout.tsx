import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { ToastProvider } from "@/components/ui/toast";
import { readAdminSession } from "@/lib/auth/session";

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  await connection();
  const session = await readAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <ToastProvider>
      <AdminShell adminName={session.name} adminEmail={session.email}>
        {children}
      </AdminShell>
    </ToastProvider>
  );
}
