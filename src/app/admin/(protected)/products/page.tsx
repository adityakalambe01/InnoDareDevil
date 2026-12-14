import { requireAdmin } from "@/lib/auth/permissions";
import { ProductsManager } from "@/components/admin/products-manager";

export const metadata = {
  title: "Products Management | Admin",
};

export default async function AdminProductsPage() {
  await requireAdmin("products:read");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Products &amp; SaaS Catalog</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage product categories, lifecycle status, pricing, features, technologies, media,
          featured priority, and SEO.
        </p>
      </div>
      <ProductsManager />
    </div>
  );
}
