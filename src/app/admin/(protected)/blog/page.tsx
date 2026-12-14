import { requireAdmin } from "@/lib/auth/permissions";
import { BlogManager } from "@/components/admin/blog-manager";

export const metadata = {
  title: "Blog Management | Admin",
};

export default async function AdminBlogPage() {
  await requireAdmin("blog:read");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Blog &amp; Content Management</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage draft, scheduled, and published posts, categories, tags, Markdown content, and SEO
          metadata.
        </p>
      </div>
      <BlogManager />
    </div>
  );
}
