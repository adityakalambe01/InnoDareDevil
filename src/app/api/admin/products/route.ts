import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Product } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const createProductSchema = z
  .object({
    name: z.string().trim().min(2).max(160),
    slug: z.string().trim().min(2).max(160).optional(),
    summary: z.string().trim().min(10).max(500),
    description: z.string().trim().min(10).max(100_000),
    categories: z.array(z.string().refine((v) => mongoose.isValidObjectId(v))).max(20).optional().default([]),
    lifecycleStatus: z.enum(["concept", "in-development", "upcoming", "beta", "live", "discontinued"]).default("concept"),
    publicationStatus: z.enum(["draft", "published", "archived"]).default("draft"),
    features: z
      .array(z.object({ title: z.string().trim().min(1).max(140), description: z.string().trim().max(1000).optional().default("") }).strict())
      .max(30)
      .optional()
      .default([]),
    technologies: z.array(z.string().trim().max(80)).max(30).optional().default([]),
    media: z.array(z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict()).max(15).optional().default([]),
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
    featured: z.boolean().optional().default(false),
    sortOrder: z.coerce.number().int().min(0).max(100_000).optional().default(0),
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
    await requireAdmin("products:read");
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? undefined;
    const lifecycleStatus = url.searchParams.get("lifecycleStatus") ?? undefined;
    const query = parseCollectionQuery({ page: url.searchParams.get("page"), limit: url.searchParams.get("limit"), sortBy: "sortOrder", order: "asc", q }, ["sortOrder", "name", "createdAt"]);
    const filter = {
      ...(lifecycleStatus ? { lifecycleStatus } : {}),
      ...(query.search ? buildLiteralSearchFilter(Product.schema, ["name", "summary"], query.search) : {}),
    };
    await connectToDatabase();
    const [items, total] = await Promise.all([
      Product.find(filter).populate("categories", "name slug").sort({ sortOrder: 1, createdAt: -1 }).skip(query.skip).limit(query.limit).lean(),
      Product.countDocuments(filter),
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
    const { data, errorResponse } = await readJsonBody(request, 131_072);
    if (errorResponse) return errorResponse;
    const body = createProductSchema.parse(data);
    await requireAdmin(body.publicationStatus === "published" ? "products:publish" : "products:write");
    await connectToDatabase();
    const item = await Product.create({
      ...body,
      slug: slugify(body.slug || body.name),
      publishedAt: body.publicationStatus === "published" ? new Date() : undefined,
    });
    return NextResponse.json({ item }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid product payload." } }, { status: 400 });
    }
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}
