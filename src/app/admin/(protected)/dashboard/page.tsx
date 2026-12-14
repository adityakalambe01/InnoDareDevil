import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowUpRight,
  FileText,
  FolderKanban,
  Inbox,
  Layers,
  MessageSquareQuote,
  Package,
  Users,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth/permissions";
import { SeedManager } from "@/components/admin/seed-manager";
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

  const [
    services,
    publishedServices,
    products,
    liveProducts,
    portfolio,
    posts,
    publishedPosts,
    totalInquiries,
    newInquiries,
    faqs,
    testimonials,
    careers,
    recentInquiries,
  ] = await Promise.all([
    Service.countDocuments({}),
    Service.countDocuments({ status: "published" }),
    Product.countDocuments({}),
    Product.countDocuments({ publicationStatus: "published" }),
    PortfolioProject.countDocuments({}),
    BlogPost.countDocuments({}),
    BlogPost.countDocuments({ status: "published" }),
    ProjectInquiry.countDocuments({}),
    ProjectInquiry.countDocuments({ status: "new" }),
    FAQ.countDocuments({}),
    Testimonial.countDocuments({}),
    Career.countDocuments({ status: "open" }),
    ProjectInquiry.find({})
      .select("fullName email projectType status createdAt")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean<Array<{ _id: { toString(): string }; fullName: string; email: string; projectType: string; status: string }>>(),
  ]);

  const primaryStats = [
    {
      label: "Published Services",
      value: publishedServices,
      sub: `${services} total configured`,
      href: "/admin/services",
      icon: Layers,
    },
    {
      label: "Live Products",
      value: liveProducts,
      sub: `${products} total in catalog`,
      href: "/admin/products",
      icon: Package,
    },
    {
      label: "Project Inquiries",
      value: totalInquiries,
      sub: newInquiries > 0 ? `+${newInquiries} new awaiting review` : "All inquiries reviewed",
      href: "/admin/inquiries",
      icon: Inbox,
      highlight: newInquiries > 0,
    },
    {
      label: "Published Insights",
      value: publishedPosts,
      sub: `${posts} total articles`,
      href: "/admin/blog",
      icon: FileText,
    },
  ];

  const chartBars = [
    { label: "Services", count: services, color: "bg-indigo-600 dark:bg-indigo-400" },
    { label: "Products", count: products, color: "bg-emerald-600 dark:bg-emerald-400" },
    { label: "Portfolio", count: portfolio, color: "bg-violet-600 dark:bg-violet-400" },
    { label: "Blog", count: posts, color: "bg-sky-600 dark:bg-sky-400" },
    { label: "FAQs", count: faqs, color: "bg-amber-500 dark:bg-amber-400" },
    { label: "Inquiries", count: totalInquiries, color: "bg-red-600 dark:bg-red-400" },
  ];
  const maxBar = Math.max(1, ...chartBars.map((b) => b.count));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Welcome back, {admin.name}. Live overview of your website content and incoming leads.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {newInquiries > 0 && (
            <Link
              href="/admin/inquiries?status=new"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {newInquiries} New {newInquiries === 1 ? "Inquiry" : "Inquiries"}
            </Link>
          )}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 shadow-2xs transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            View Site
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 4 Primary shadcn-style Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {primaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-slate-300 dark:border-white/10 dark:bg-[#0d111a] dark:hover:border-white/20"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="mt-2.5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {stat.value}
              </div>
              <p
                className={
                  stat.highlight
                    ? "mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400"
                    : "mt-1 text-xs text-slate-500 dark:text-slate-400"
                }
              >
                {stat.sub}
              </p>
            </Link>
          );
        })}
      </div>

      {/* 2-Column Overview Grid */}
      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* Left: Content Distribution Overview */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-[#0d111a]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                Content &amp; Pipeline Overview
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Live record counts across MongoDB collections
              </p>
            </div>
            <Link
              href="/admin/system"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              System Settings →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-6 items-end gap-3 pt-4" style={{ height: 210 }}>
            {chartBars.map((bar) => {
              const pct = Math.max(12, Math.round((bar.count / maxBar) * 100));
              return (
                <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {bar.count}
                  </span>
                  <div className="flex w-full max-w-[44px] flex-1 items-end rounded-lg bg-slate-100 p-1 dark:bg-white/[0.04]">
                    <div
                      className={`w-full rounded-md transition-all ${bar.color}`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="truncate text-[0.72rem] font-medium text-slate-500 dark:text-slate-400">
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Recent Inquiries Feed */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-[#0d111a]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                Recent Inquiries
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Latest project scoping requests
              </p>
            </div>
            <Link
              href="/admin/inquiries"
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              View all →
            </Link>
          </div>

          <div className="mt-5 divide-y divide-slate-100 dark:divide-white/10">
            {recentInquiries.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                No inquiries submitted yet. Submissions from the homepage &amp; contact page appear
                here.
              </div>
            ) : (
              recentInquiries.map((inq) => (
                <div key={inq._id.toString()} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-slate-950 dark:text-white">
                      {inq.fullName}
                    </div>
                    <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {inq.email} · {inq.projectType}
                    </div>
                  </div>
                  <span
                    className={
                      inq.status === "new"
                        ? "shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "shrink-0 rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    }
                  >
                    {inq.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Seed & Reset Content From Dashboard */}
      <SeedManager />

      {/* Bottom Secondary Modules */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/portfolio"
          className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-slate-300 dark:border-white/10 dark:bg-[#0d111a] dark:hover:border-white/20"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-300">
            <FolderKanban className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950 dark:text-white">
              Portfolio &amp; Case Studies ({portfolio})
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Manage published architecture case studies and sample blueprints.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/content"
          className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-slate-300 dark:border-white/10 dark:bg-[#0d111a] dark:hover:border-white/20"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-300">
            <MessageSquareQuote className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950 dark:text-white">
              FAQs ({faqs}) &amp; Testimonials ({testimonials})
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Edit homepage FAQs and approve client testimonials.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/content"
          className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-slate-300 dark:border-white/10 dark:bg-[#0d111a] dark:hover:border-white/20"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-300">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950 dark:text-white">
              Open Careers ({careers})
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Publish open engineering roles and review candidate applications.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
