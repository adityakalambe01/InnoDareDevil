import Link from "next/link";
import { connection } from "next/server";
import { PageHeading } from "@/components/sections/page-heading";
import { InquiryControls } from "@/components/admin/inquiry-controls";
import { SearchField } from "@/components/ui/search-field";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/states";
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { requireAdmin } from "@/lib/auth/permissions";
import { connectToDatabase } from "@/lib/mongodb";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { pageCount } from "@/lib/pagination";
import { ContactInquiry, ProjectInquiry } from "@/models";

export const metadata = { title: "Inquiries | Admin" };

type SearchParams = Record<string, string | string[] | undefined>;
function first(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

const STATUSES = ["new", "contacted", "in-discussion", "proposal-sent", "converted", "rejected", "closed"] as const;

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  await requireAdmin("inquiries:read");
  await connection();
  await connectToDatabase();

  const params = await searchParams;
  const type = first(params.type) === "contact" ? "contact" : "project";
  const q = first(params.q)?.slice(0, 100) ?? "";
  const status = first(params.status) ?? "";
  const page = Number(first(params.page) ?? 1) || 1;

  const query = parseCollectionQuery({ page, limit: 20, sortBy: "createdAt", order: "desc", q }, ["createdAt"]);
  const Model = type === "project" ? ProjectInquiry : ContactInquiry;
  const filter = {
    ...(STATUSES.includes(status as (typeof STATUSES)[number]) ? { status } : {}),
    ...(query.search
      ? buildLiteralSearchFilter(Model.schema, ["fullName", "email", "company", "message"], query.search)
      : {}),
  };

  const [records, total] = await Promise.all([
    Model.find(filter)
      .select("fullName email phone company projectType budget timeline message status internalNotes createdAt")
      .sort({ createdAt: -1, _id: -1 })
      .skip(query.skip)
      .limit(query.limit)
      .lean(),
    Model.countDocuments(filter),
  ]);

  const inquiries = records.map((record) => ({
    id: String(record._id),
    fullName: String(record.fullName),
    email: String(record.email),
    phone: typeof record.phone === "string" ? record.phone : "",
    company: typeof record.company === "string" ? record.company : "",
    projectType: typeof record.projectType === "string" ? record.projectType : "General Contact",
    budget: typeof record.budget === "string" ? record.budget : "",
    timeline: typeof record.timeline === "string" ? record.timeline : "",
    message: String(record.message),
    status: String(record.status),
    createdAt: record.createdAt instanceof Date ? record.createdAt.toISOString() : "",
    notes: (Array.isArray(record.internalNotes) ? record.internalNotes : []).map((value: unknown) => {
      const note = value as { body?: unknown; createdAt?: unknown };
      return {
        body: typeof note.body === "string" ? note.body : "",
        createdAt: note.createdAt instanceof Date ? note.createdAt.toISOString() : "",
      };
    }),
  }));

  return (
    <section className="space-y-6">
      <PageHeading
        eyebrow="Administration"
        title="Inquiries"
        description="Review private project and contact requests, filter by status, update progress, and add internal notes."
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <Link
            href={`/admin/inquiries?type=project${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              type === "project" ? "bg-indigo-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Project Inquiries
          </Link>
          <Link
            href={`/admin/inquiries?type=contact${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              type === "contact" ? "bg-indigo-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Contact Inquiries
          </Link>
        </div>
        <SearchField action="/admin/inquiries" query={q} placeholder="Search inquiries..." />
      </div>

      <nav className="flex flex-wrap gap-2" aria-label="Filter by status">
        <Link
          href={`/admin/inquiries?type=${type}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
            !status ? "border-indigo-400 bg-indigo-500/20 text-white" : "border-white/15 text-slate-300"
          }`}
        >
          All ({total})
        </Link>
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/inquiries?type=${type}&status=${s}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              status === s ? "border-indigo-400 bg-indigo-500/20 text-white" : "border-white/15 text-slate-300"
            }`}
          >
            {s.replaceAll("-", " ")}
          </Link>
        ))}
      </nav>

      {inquiries.length ? (
        <TableFrame className="mt-4">
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Inquiry</TableHeaderCell>
                <TableHeaderCell>Project details</TableHeaderCell>
                <TableHeaderCell>Message</TableHeaderCell>
                <TableHeaderCell>Manage</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inquiries.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="min-w-56 align-top">
                    <p className="font-medium text-white">{item.fullName}</p>
                    <a className="mt-1 block text-violet-200 hover:underline" href={`mailto:${encodeURIComponent(item.email)}`}>
                      {item.email}
                    </a>
                    {item.phone && <p className="mt-1 text-xs text-white/50">{item.phone}</p>}
                    {item.company && <p className="mt-1 text-xs text-white/50">{item.company}</p>}
                    <p className="mt-2 text-xs text-white/40">
                      {item.createdAt ? new Date(item.createdAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) : ""} UTC
                    </p>
                  </TableCell>
                  <TableCell className="min-w-40 align-top">
                    <p>{item.projectType}</p>
                    {item.budget && <p className="mt-1 text-xs text-white/50">Budget: {item.budget}</p>}
                    {item.timeline && <p className="mt-1 text-xs text-white/50">Timeline: {item.timeline}</p>}
                  </TableCell>
                  <TableCell className="min-w-72 max-w-md align-top">
                    <p className="whitespace-pre-wrap text-white/70">{item.message}</p>
                    {item.notes.length > 0 && (
                      <details className="mt-4">
                        <summary className="cursor-pointer text-xs text-violet-200">
                          Internal notes ({item.notes.length})
                        </summary>
                        <ul className="mt-2 space-y-2">
                          {item.notes.map((note, index) => (
                            <li className="rounded-lg bg-white/[.03] p-3 text-xs text-white/65" key={`${item.id}-note-${index}`}>
                              <p className="whitespace-pre-wrap">{note.body}</p>
                              {note.createdAt && (
                                <time className="mt-2 block text-[10px] text-white/35" dateTime={note.createdAt}>
                                  {new Date(note.createdAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC
                                </time>
                              )}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </TableCell>
                  <TableCell className="align-top">
                    <InquiryControls id={item.id} status={item.status} inquiryType={type} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableFrame>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No matching inquiries"
            description="New requests sent through the public scoping forms will appear here."
          />
        </div>
      )}

      <Pagination
        currentPage={query.page}
        totalPages={pageCount(total, query.limit)}
        hrefForPage={(nextPage) =>
          `/admin/inquiries?type=${type}&page=${nextPage}${status ? `&status=${status}` : ""}${
            q ? `&q=${encodeURIComponent(q)}` : ""
          }`
        }
      />
    </section>
  );
}
