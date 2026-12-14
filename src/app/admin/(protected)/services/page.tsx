import { requireAdmin } from "@/lib/auth/permissions";
import { ServicesManager } from "@/components/admin/services-manager";

export const metadata = {
  title: "Services Management | Admin",
};

export default async function AdminServicesPage() {
  await requireAdmin("services:read");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Services Management</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage service categories, publication status, sort order, features, technologies,
          media, and SEO metadata.
        </p>
      </div>
      <ServicesManager />
    </div>
  );
}
