import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { PortfolioProject } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const updateProjectSchema = z
  .object({
    title: z.string().trim().min(2).max(180).optional(),
    slug: z.string().trim().min(2).max(180).optional(),
    summary: z.string().trim().min(10).max(500).optional(),
    challenge: z.string().trim().min(10).max(20_000).optional(),
    solution: z.string().trim().min(10).max(20_000).optional(),
    results: z.string().trim().max(20_000).optional(),
    clientName: z.string().trim().max(160).optional(),
    clientNameApproved: z.boolean().optional(),
    categories: z.array(z.string().refine((v) => mongoose.isValidObjectId(v))).max(20).optional(),
    screenshots: z.array(z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict()).max(15).optional(),
    technologies: z.array(z.string().trim().max(80)).max(30).optional(),
    projectUrl: z.string().trim().max(2048).optional(),
    featured: z.boolean().optional(),
    isSample: z.boolean().optional(),
    status: z.enum(["draft", "published", "archived"]).optional(),
    seo: z
      .object({
        title: z.string().trim().max(160).optional().default(""),
        description: z.string().trim().max(320).optional().default(""),
        keywords: z.array(z.string().trim().max(60)).max(20).optional().default([]),
        noIndex: z.boolean().optional().default(false),
      })
      .strict()
      .optional(),
  })
  .strict();

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  try {
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid project ID." } }, { status: 400 });
    }
    const { data, errorResponse } = await readJsonBody(request, 131_072);
    if (errorResponse) return errorResponse;
    const body = updateProjectSchema.parse(data);
    await requireAdmin(body.status === "published" ? "portfolio:publish" : "portfolio:write");
    if (body.clientName && body.clientNameApproved === false) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Client name requires documented approval." } },
        { status: 400 },
      );
    }
    const update: Record<string, unknown> = { ...body };
    if (body.slug) update.slug = slugify(body.slug);
    if (body.status === "published") update.publishedAt = new Date();
    if (body.clientNameApproved === false) update.clientName = "";
    await connectToDatabase();
    const item = await PortfolioProject.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true }).populate("categories", "name slug").lean();
    if (!item) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Project not found." } }, { status: 404 });
    return NextResponse.json({ item }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid project update." } }, { status: 400 });
    }
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  try {
    await requireAdmin("portfolio:delete");
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid project ID." } }, { status: 400 });
    }
    await connectToDatabase();
    const deleted = await PortfolioProject.findByIdAndDelete(id).lean();
    if (!deleted) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Project not found." } }, { status: 404 });
    return NextResponse.json({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}
