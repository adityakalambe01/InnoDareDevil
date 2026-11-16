import { connection } from "next/server";
import { PageHeading } from "@/components/sections/page-heading";
import { InquiryControls } from "@/components/admin/inquiry-controls";
import { EmptyState } from "@/components/ui/states";
import { Table, TableBody, TableCell, TableFrame, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { requireAdmin } from "@/lib/auth/permissions";
import { connectToDatabase } from "@/lib/mongodb";
import { ProjectInquiry } from "@/models";

export const metadata = { title: "Project inquiries" };

export default async function AdminInquiriesPage() {
  await requireAdmin("inquiries:read");
  await connection();
  await connectToDatabase();
  const records = await ProjectInquiry.find({}).select("fullName email phone company projectType budget timeline message status internalNotes createdAt").sort({ createdAt: -1, _id: -1 }).limit(50).lean();
  const inquiries = records.map((record) => ({
    id: String(record._id),
    fullName: String(record.fullName),
    email: String(record.email),
    phone: typeof record.phone === "string" ? record.phone : "",
    company: typeof record.company === "string" ? record.company : "",
    projectType: String(record.projectType),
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
    <section>
      <PageHeading eyebrow="Administration" title="Project inquiries" description="Review private project requests, update their status, and add internal notes." />
      {inquiries.length ? (
        <TableFrame className="mt-8">
          <Table>
            <TableHead><TableRow><TableHeaderCell>Inquiry</TableHeaderCell><TableHeaderCell>Project details</TableHeaderCell><TableHeaderCell>Message</TableHeaderCell><TableHeaderCell>Manage</TableHeaderCell></TableRow></TableHead>
            <TableBody>
              {inquiries.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="min-w-56 align-top"><p className="font-medium text-white">{item.fullName}</p><a className="mt-1 block text-violet-200 hover:underline" href={`mailto:${encodeURIComponent(item.email)}`}>{item.email}</a>{item.phone && <p className="mt-1 text-xs text-white/50">{item.phone}</p>}{item.company && <p className="mt-1 text-xs text-white/50">{item.company}</p>}<p className="mt-2 text-xs text-white/40">{item.createdAt ? new Date(item.createdAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) : ""} UTC</p></TableCell>
                  <TableCell className="min-w-40 align-top"><p>{item.projectType}</p>{item.budget && <p className="mt-1 text-xs text-white/50">Budget: {item.budget}</p>}{item.timeline && <p className="mt-1 text-xs text-white/50">Timeline: {item.timeline}</p>}</TableCell>
                  <TableCell className="min-w-72 max-w-md align-top"><p className="whitespace-pre-wrap text-white/70">{item.message}</p>{item.notes.length > 0 && <details className="mt-4"><summary className="cursor-pointer text-xs text-violet-200">Internal notes ({item.notes.length})</summary><ul className="mt-2 space-y-2">{item.notes.map((note, index) => <li className="rounded-lg bg-white/[.03] p-3 text-xs text-white/65" key={`${item.id}-note-${index}`}><p className="whitespace-pre-wrap">{note.body}</p>{note.createdAt && <time className="mt-2 block text-[10px] text-white/35" dateTime={note.createdAt}>{new Date(note.createdAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC</time>}</li>)}</ul></details>}</TableCell>
                  <TableCell className="align-top"><InquiryControls id={item.id} status={item.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableFrame>
      ) : <div className="mt-8"><EmptyState title="No project inquiries yet" description="New project requests sent through the public contact form will appear here." /></div>}
    </section>
  );
}
