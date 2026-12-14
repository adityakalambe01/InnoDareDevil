import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { BlogPost, Tag } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const createPostSchema = z
  .object({
    title: z.string().trim().min(2).max(180),
    slug: z.string().trim().min(2).max(180).optional(),
    excerpt: z.string().trim().min(10).max(500),
    content: z.string().trim().min(10).max(500_000),
    contentFormat: z.enum(["markdown", "plain-text"]).default("markdown"),
    category: z.string().refine((v) => mongoose.isValidObjectId(v), "Invalid category ID"),
    tagNames: z.array(z.string().trim().min(1).max(80)).max(15).optional().default([]),
    status: z.enum(["draft", "scheduled", "published", "archived"]).default("draft"),
    scheduledAt: z.string().datetime().optional(),
    publishedAt: z.string().datetime().optional(),
    featuredImage: z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict().optional(),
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

export async function GET(request: Request) {
  try {
    await requireAdmin("blog:read");
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? undefined;
    const status = url.searchParams.get("status") ?? undefined;
    const query = parseCollectionQuery({ page: url.searchParams.get("page"), limit: url.searchParams.get("limit"), sortBy: "publishedAt", order: "desc", q }, ["publishedAt", "title", "createdAt"]);
    const filter = {
      ...(status ? { status } : {}),
      ...(query.search ? buildLiteralSearchFilter(BlogPost.schema, ["title", "excerpt"], query.search) : {}),
    };
    await connectToDatabase();
    const [items, total] = await Promise.all([
      BlogPost.find(filter)
        .populate("category", "name slug")
        .populate("tags", "name slug")
        .populate("author", "name email")
        .sort({ createdAt: -1 })
        .skip(query.skip)
        .limit(query.limit)
        .lean(),
      BlogPost.countDocuments(filter),
    ]);
    return NextResponse.json({ items, page: query.page, limit: query.limit, total }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  try {
    const { data, errorResponse } = await readJsonBody(request, 524_288);
    if (errorResponse) return errorResponse;
    const body = createPostSchema.parse(data);
    const principal = await requireAdmin(
      body.status === "published" || body.status === "scheduled" ? "blog:publish" : "blog:write",
    );

    if (body.status === "scheduled" && !body.scheduledAt) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Scheduled posts require scheduledAt." } },
        { status: 400 },
      );
    }

    await connectToDatabase();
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

    const { tagNames: _omit, ...rest } = body;
    void _omit;

    const item = await BlogPost.create({
      ...rest,
      tags: tagIds,
      author: principal.id,
      slug: slugify(body.slug || body.title),
      scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : undefined,
      publishedAt:
        body.publishedAt
          ? new Date(body.publishedAt)
          : body.status === "published"
          ? new Date()
          : undefined,
    });
    return NextResponse.json({ item }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid blog post payload." } }, { status: 400 });
    }
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}
