import { NextResponse } from "next/server";
import { z } from "zod";
import { ContactInquiry, ProjectInquiry } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth/permissions";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { toPublicError } from "@/lib/errors";

const querySchema = z.object({
  type: z.enum(["contact", "project"]).default("project"),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
  q: z.string().trim().max(100).optional(),
  status: z.enum(["new", "contacted", "in-discussion", "proposal-sent", "converted", "rejected", "closed"]).optional(),
});

export async function GET(request: Request) {
  try {
    await requireAdmin("inquiries:read");
    const url = new URL(request.url);
    const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams.entries()));
    if (!parsed.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid inquiry filters." } }, { status: 400 });
    const { type, status, q } = parsed.data;
    const query = parseCollectionQuery({ page: parsed.data.page, limit: parsed.data.limit, sortBy: "createdAt", order: "desc", q }, ["createdAt"]);
    const Model = type === "project" ? ProjectInquiry : ContactInquiry;
    const filter = {
      ...(status ? { status } : {}),
      ...(query.search ? buildLiteralSearchFilter(Model.schema, ["fullName", "email", "company", "message"], query.search) : {}),
    };
    await connectToDatabase();
    const [items, total] = await Promise.all([
      Model.find(filter).select("fullName email phone company projectType budget timeline message status internalNotes createdAt updatedAt").sort({ createdAt: -1, _id: -1 }).skip(query.skip).limit(query.limit).lean(),
      Model.countDocuments(filter),
    ]);
    return NextResponse.json({ items, page: query.page, limit: query.limit, total }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status, headers: { "Cache-Control": "no-store" } });
  }
}
