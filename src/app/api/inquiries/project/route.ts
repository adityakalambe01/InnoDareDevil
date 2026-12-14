import { NextResponse } from "next/server";
import { z } from "zod";
import { ProjectInquiry } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { inquiryRateLimitKeys, consumeRateLimitAttempt } from "@/lib/auth/rate-limit";
import { sendInquiryNotification } from "@/lib/notifications/email";
import { toPublicError } from "@/lib/errors";

const projectInquirySchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(180).optional().default(""),
  projectType: z.string().trim().min(2).max(120),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(20).max(20_000),
  ndaRequested: z.boolean().optional().default(false),
  source: z.enum(["website-contact-form", "homepage-inquiry"]).optional().default("website-contact-form"),
  consent: z.literal(true),
  website: z.string().max(500).optional().default(""),
}).strict();

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Content-Type must be application/json." } }, { status: 415 });
  }
  try {
    const bytes = await readBodyWithLimit(request, 32_768);
    if (!bytes) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Request body is too large." } }, { status: 413 });
    let rawBody: string;
    try { rawBody = new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
    catch { return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Request body must be valid UTF-8." } }, { status: 400 }); }
    const body = projectInquirySchema.parse(JSON.parse(rawBody) as unknown);
    // Honeypot submissions receive the same success response but are not persisted.
    if (body.website) return NextResponse.json({ accepted: true }, { status: 201, headers: { "Cache-Control": "no-store" } });

    await consumeRateLimitAttempt(inquiryRateLimitKeys(request, body.email));
    await connectToDatabase();
    const created = await ProjectInquiry.create({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      company: body.company,
      projectType: body.projectType,
      budget: body.budget,
      timeline: body.timeline,
      message: body.ndaRequested ? `[Mutual NDA Requested]\n\n${body.message}` : body.message,
      consentedAt: new Date(),
      source: body.source,
    });
    await sendInquiryNotification({
      inquiryId: String(created._id),
      fullName: body.fullName,
      email: body.email,
      projectType: body.projectType,
      source: body.source,
      ndaRequested: body.ndaRequested,
    });
    return NextResponse.json({ accepted: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError || error instanceof SyntaxError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Check the required fields and try again." } }, { status: 400, headers: { "Cache-Control": "no-store" } });
    }
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status, headers: { "Cache-Control": "no-store" } });
  }
}

async function readBodyWithLimit(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) { await reader.cancel(); return null; }
    chunks.push(value);
  }
  const result = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) { result.set(chunk, offset); offset += chunk.byteLength; }
  return result;
}
