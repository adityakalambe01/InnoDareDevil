import { requireAdmin } from "@/lib/auth/permissions";
import { CollectionManager, type EntityTabDef } from "@/components/admin/collection-manager";
import { MaintenanceControl } from "@/components/admin/maintenance-control";

export const metadata = { title: "System, Settings & Access | Admin" };

const TABS: EntityTabDef[] = [
  {
    key: "navigation",
    label: "Navigation Items",
    allowCreate: true,
    allowDelete: true,
    titleField: "label",
    subtitleField: "href",
    sampleJson: JSON.stringify(
      { label: "IndiChat Org", href: "/indichat-organization", location: "header", sortOrder: 1, isExternal: false, status: "active" },
      null,
      2,
    ),
  },
  {
    key: "settings",
    label: "Site Settings",
    allowCreate: true,
    allowDelete: true,
    titleField: "key",
    subtitleField: "group",
    sampleJson: JSON.stringify(
      { key: "contact.email", group: "contact", value: "hello@innodaredevil.com", isPublic: true },
      null,
      2,
    ),
  },
  {
    key: "media",
    label: "Media Assets",
    allowCreate: true,
    allowDelete: true,
    titleField: "filename",
    subtitleField: "url",
    sampleJson: JSON.stringify(
      { filename: "hero-preview.png", url: "https://example.com/hero.png", mimeType: "image/png", sizeBytes: 12000, alt: "Hero preview" },
      null,
      2,
    ),
  },
  {
    key: "users",
    label: "Admin Users",
    allowCreate: false,
    allowDelete: false,
    titleField: "email",
    subtitleField: "status",
    sampleJson: "{}",
  },
  {
    key: "roles",
    label: "Roles & RBAC",
    allowCreate: true,
    allowDelete: true,
    titleField: "name",
    subtitleField: "slug",
    sampleJson: JSON.stringify(
      { name: "Reviewer", slug: "reviewer", permissions: ["dashboard:read", "inquiries:read"], isSystem: false },
      null,
      2,
    ),
  },
];

export default async function AdminSystemPage() {
  await requireAdmin("dashboard:read");
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Navigation, Settings, Media &amp; Access Control
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage header/footer navigation items, site settings, media assets, admin users, and RBAC
          roles.
        </p>
      </div>
      <MaintenanceControl />
      <CollectionManager tabs={TABS} />
    </div>
  );
}
