import { PageHeading } from "@/components/sections/page-heading";

const industries = [
  "Real Estate",
  "E-commerce and Retail",
  "Education",
  "Healthcare",
  "Finance",
  "Manufacturing",
  "Startups",
  "Professional Services",
  "Enterprise Organizations",
];

export const metadata = { title: "Industries", description: "Industries served by InnoDareDevil digital product teams." };

export default function IndustriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <PageHeading eyebrow="Industries" title="Technology shaped around the work." description="Digital products can support distinct workflows, customers, and operating needs. These are the industry areas InnoDareDevil serves." />
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry, index) => <li className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[.02] p-5" key={industry}><span className="font-mono text-xs text-violet-200">{String(index + 1).padStart(2, "0")}</span><span className="font-medium">{industry}</span></li>)}
      </ul>
    </main>
  );
}
