import { requireAdmin } from "@/lib/auth/permissions";
import { PortfolioManager } from "@/components/admin/portfolio-manager";

export const metadata = {
  title: "Portfolio Management | Admin",
};

export default async function AdminPortfolioPage() {
  await requireAdmin("portfolio:read");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Portfolio &amp; Case Studies</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage case studies, project categories, Sample labels, and client-name publication
          approvals.
        </p>
      </div>
      <PortfolioManager />
    </div>
  );
}
