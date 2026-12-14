import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { BlogPost, Tag } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const updatePostSchema = z
  .object({
    title: z.string().trim().min(2).max(180).optional(),
    slug: z.string().trim().min(2).max(180).optional(),
    excerpt: z.string().trim().min(10).max(500).optional(),
    content: z.string().trim().min(10).max(500_000).optional(),
    contentFormat: z.enum(["markdown", "plain-text"]).optional(),
    category: z.string().refine((v) => mongoose.isValidObjectId(v), "Invalid category ID").optional(),
    tagNames: z.array(z.string().trim().min(1).max(80)).max(15).optional(),
    status: z.enum(["draft", "scheduled", "published", "archived"]).optional(),
    scheduledAt: z.string().datetime().nullable().optional(),
    publishedAt: z.string().datetime().nullable().optional(),
    featuredImage: z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict().nullable().optional(),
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
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid post ID." } }, { status: 400 });
    }
    const { data, errorResponse } = await readJsonBody(request, 524_288);
    if (errorResponse) return errorResponse;
    const body = updatePostSchema.parse(data);
    await requireAdmin(
      body.status === "published" || body.status === "scheduled" ? "blog:publish" : "blog:write",
    );

    await connectToDatabase();
    const update: Record<string, unknown> = { ...body };
    delete update.tagNames;
    if (body.slug) update.slug = slugify(body.slug);
    if (body.scheduledAt) update.scheduledAt = new Date(body.scheduledAt);
    if (body.publishedAt) update.publishedAt = new Date(body.publishedAt);
    if (body.status === "published" && !body.publishedAt) update.publishedAt = new Date();

    if (body.tagNames) {
      const tagIds: mongoose.Types.ObjectId[] = [];
      for (const rawName of body.tagNames) {
        const normalized = rawName.toLowerCase();
        const tagSlug = slugify(normalized);
        const tag = await Tag.findOneAndUpdate(
          { slug: tagSlug },
          { $setOnInsert: { name: normalized, slug: tagSlug } },
          { upsert: true, new: true },
        );
        tagIds.push(tag._id as mongoose.Types.ObjectId);
      }
      update.tags = tagIds;
    }

    const item = await BlogPost.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true })
      .populate("category", "name slug")
      .populate("tags", "name slug")
      .populate("author", "name email")
      .lean();
    if (!item) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Post not found." } }, { status: 404 });
    return NextResponse.json({ item }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid post update." } }, { status: 400 });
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
    await requireAdmin("blog:delete");
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid post ID." } }, { status: 400 });
    }
    await connectToDatabase();
    const deleted = await BlogPost.findByIdAndDelete(id).lean();
    if (!deleted) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Post not found." } }, { status: 404 });
    return NextResponse.json({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}
