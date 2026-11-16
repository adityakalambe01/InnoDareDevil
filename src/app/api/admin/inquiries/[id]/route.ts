import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ContactInquiry, ProjectInquiry } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { toPublicError } from "@/lib/errors";

const updateSchema = z.object({
  type: z.enum(["contact", "project"]),
  status: z.enum(["new", "contacted", "in-discussion", "proposal-sent", "converted", "rejected", "closed"]).optional(),
  note: z.string().trim().min(1).max(5000).optional(),
}).strict().refine((value) => value.status !== undefined || value.note !== undefined);

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Content-Type must be application/json." } }, { status: 415 });
  }
  try {
    const principal = await requireAdmin("inquiries:update");
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid inquiry ID." } }, { status: 400 });
    const raw = await readBodyWithLimit(request, 8192);
    if (!raw) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Request body is too large." } }, { status: 413 });
    const body = updateSchema.parse(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw)) as unknown);
    await connectToDatabase();
    const Model = body.type === "project" ? ProjectInquiry : ContactInquiry;
    const update: Record<string, unknown> = {};
    if (body.status !== undefined) update.$set = { status: body.status };
    if (body.note !== undefined) update.$push = { internalNotes: { body: body.note, author: principal.id, createdAt: new Date() } };
    const inquiry = await Model.findByIdAndUpdate(id, update, { new: true, runValidators: true }).select("status updatedAt").lean();
    if (!inquiry) return NextResponse.json({ error: { code: "NOT_FOUND", message: "The requested inquiry was not found." } }, { status: 404 });
    return NextResponse.json({ id, type: body.type, status: inquiry.status, updatedAt: inquiry.updatedAt }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError || error instanceof SyntaxError || error instanceof TypeError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Provide a valid inquiry update." } }, { status: 400, headers: { "Cache-Control": "no-store" } });
    }
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status, headers: { "Cache-Control": "no-store" } });
  }
}

async function readBodyWithLimit(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) { await reader.cancel(); return null; }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return body;
}
