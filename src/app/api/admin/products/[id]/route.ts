import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Product } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const updateProductSchema = z
  .object({
    name: z.string().trim().min(2).max(160).optional(),
    slug: z.string().trim().min(2).max(160).optional(),
    summary: z.string().trim().min(10).max(500).optional(),
    description: z.string().trim().min(10).max(100_000).optional(),
    categories: z.array(z.string().refine((v) => mongoose.isValidObjectId(v))).max(20).optional(),
    lifecycleStatus: z.enum(["concept", "in-development", "upcoming", "beta", "live", "discontinued"]).optional(),
    publicationStatus: z.enum(["draft", "published", "archived"]).optional(),
    features: z.array(z.object({ title: z.string().trim().min(1).max(140), description: z.string().trim().max(1000).optional().default("") }).strict()).max(30).optional(),
    technologies: z.array(z.string().trim().max(80)).max(30).optional(),
    media: z.array(z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict()).max(15).optional(),
    pricing: z
      .object({
        model: z.enum(["free", "one-time", "subscription", "custom", "unannounced"]).default("unannounced"),
        startingPrice: z.coerce.number().min(0).optional(),
        currency: z.string().trim().length(3).toUpperCase().optional(),
        note: z.string().trim().max(300).optional(),
      })
      .strict()
      .optional(),
    productUrl: z.string().trim().max(2048).optional(),
    featured: z.boolean().optional(),
    sortOrder: z.coerce.number().int().min(0).max(100_000).optional(),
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
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid product ID." } }, { status: 400 });
    }
    const { data, errorResponse } = await readJsonBody(request, 131_072);
    if (errorResponse) return errorResponse;
    const body = updateProductSchema.parse(data);
    await requireAdmin(body.publicationStatus === "published" ? "products:publish" : "products:write");
    const update: Record<string, unknown> = { ...body };
    if (body.slug) update.slug = slugify(body.slug);
    if (body.publicationStatus === "published") update.publishedAt = new Date();
    await connectToDatabase();
    const item = await Product.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true }).populate("categories", "name slug").lean();
    if (!item) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Product not found." } }, { status: 404 });
    return NextResponse.json({ item }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid product update." } }, { status: 400 });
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
    await requireAdmin("products:delete");
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid product ID." } }, { status: 400 });
    }
    await connectToDatabase();
    const deleted = await Product.findByIdAndDelete(id).lean();
    if (!deleted) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Product not found." } }, { status: 404 });
    return NextResponse.json({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}
