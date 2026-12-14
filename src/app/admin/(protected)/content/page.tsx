import { requireAdmin } from "@/lib/auth/permissions";
import { CollectionManager, type EntityTabDef } from "@/components/admin/collection-manager";

export const metadata = { title: "Content & Careers | Admin" };

const TABS: EntityTabDef[] = [
  {
    key: "faqs",
    label: "FAQs",
    allowCreate: true,
    allowDelete: true,
    titleField: "question",
    subtitleField: "status",
    sampleJson: JSON.stringify(
      { question: "New FAQ question?", answer: "Detailed answer here.", category: "General", status: "published", sortOrder: 0 },
      null,
      2,
    ),
  },
  {
    key: "testimonials",
    label: "Testimonials",
    allowCreate: true,
    allowDelete: true,
    titleField: "authorName",
    subtitleField: "companyName",
    sampleJson: JSON.stringify(
      { quote: "Client quote...", authorName: "Name", authorRole: "CTO", companyName: "Company", publicationApproved: true, status: "approved", sortOrder: 0 },
      null,
      2,
    ),
  },
  {
    key: "careers",
    label: "Careers",
    allowCreate: true,
    allowDelete: true,
    titleField: "title",
    subtitleField: "status",
    sampleJson: JSON.stringify(
      { title: "Senior Full-Stack Engineer", location: "Remote", employmentType: "full-time", summary: "Build AI & SaaS platforms.", description: "Role details...", status: "open" },
      null,
      2,
    ),
  },
  {
    key: "applications",
    label: "Job Applications",
    allowCreate: false,
    allowDelete: false,
    titleField: "applicantName",
    subtitleField: "status",
    sampleJson: "{}",
  },
];

export default async function AdminContentPage() {
  await requireAdmin("dashboard:read");
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">FAQs, Testimonials &amp; Careers</h1>
        <p className="mt-1 text-sm text-slate-400">
          Permissioned CRUD with search, sorting, pagination, and destructive confirmations.
        </p>
      </div>
      <CollectionManager tabs={TABS} />
    </div>
  );
}
