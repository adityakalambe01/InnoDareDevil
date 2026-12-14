import Link from "next/link";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth/permissions";
import { connectToDatabase } from "@/lib/mongodb";
import {
  BlogPost,
  Career,
  FAQ,
  PortfolioProject,
  Product,
  ProjectInquiry,
  Service,
  Testimonial,
} from "@/models";

export const metadata = { title: "Dashboard | Admin" };

export default async function AdminDashboardPage() {
  const admin = await requireAdmin("dashboard:read");
  await connection();
  await connectToDatabase();

  const [services, products, portfolio, posts, newInquiries, faqs, testimonials, careers] =
    await Promise.all([
      Service.countDocuments({}),
      Product.countDocuments({}),
      PortfolioProject.countDocuments({}),
      BlogPost.countDocuments({}),
      ProjectInquiry.countDocuments({ status: "new" }),
      FAQ.countDocuments({}),
      Testimonial.countDocuments({}),
      Career.countDocuments({ status: "open" }),
    ]);

  const kpis = [
    { label: "Services", value: services, href: "/admin/services" },
    { label: "Products", value: products, href: "/admin/products" },
    { label: "Portfolio", value: portfolio, href: "/admin/portfolio" },
    { label: "Blog Posts", value: posts, href: "/admin/blog" },
    { label: "New Inquiries", value: newInquiries, href: "/admin/inquiries" },
    { label: "FAQs", value: faqs, href: "/admin/content" },
    { label: "Testimonials", value: testimonials, href: "/admin/content" },
    { label: "Open Roles", value: careers, href: "/admin/content" },
  ];

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">
            Administration
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Welcome, {admin.name}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Overview of published &amp; draft modules, incoming inquiries, and system configuration.
          </p>
        </div>
        {newInquiries > 0 && (
          <Link
            href="/admin/inquiries?status=new"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {newInquiries} new {newInquiries === 1 ? "inquiry" : "inquiries"} awaiting review →
          </Link>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40 dark:hover:bg-white/[0.06]"
          >
            <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {kpi.label}
            </div>
            <div className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{kpi.value}</div>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/services"
          className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40"
        >
          <div className="font-semibold text-slate-950 dark:text-white">Services &amp; Products</div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Manage services, 4 live products, pricing, and roadmap status.
          </p>
        </Link>
        <Link
          href="/admin/content"
          className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40"
        >
          <div className="font-semibold text-slate-950 dark:text-white">FAQs, Testimonials &amp; Careers</div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Manage FAQs, approved client testimonials, open roles, and applications.
          </p>
        </Link>
        <Link
          href="/admin/system"
          className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40"
        >
          <div className="font-semibold text-slate-950 dark:text-white">Navigation, Settings &amp; RBAC</div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Configure mega-menu links, site settings, media assets, users, and roles.
          </p>
        </Link>
      </div>
    </section>
  );
}
