import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Service } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const featureSchema = z
  .object({
    title: z.string().trim().min(1).max(140),
    description: z.string().trim().max(1000).optional().default(""),
    icon: z.string().trim().max(80).optional().default(""),
  })
  .strict();

const mediaSchema = z
  .object({
    url: z.string().trim().url().max(2048),
    alt: z.string().trim().max(300).optional().default(""),
  })
  .strict();

const seoSchema = z
  .object({
    title: z.string().trim().max(160).optional().default(""),
    description: z.string().trim().max(320).optional().default(""),
    keywords: z.array(z.string().trim().max(60)).max(20).optional().default([]),
    noIndex: z.boolean().optional().default(false),
  })
  .strict();

const createServiceSchema = z
  .object({
    title: z.string().trim().min(2).max(160),
    slug: z.string().trim().min(2).max(160).optional(),
    summary: z.string().trim().min(10).max(500),
    body: z.string().trim().min(10).max(100_000),
    category: z.string().refine((v) => mongoose.isValidObjectId(v), "Invalid category ID"),
    features: z.array(featureSchema).max(30).optional().default([]),
    technologies: z.array(z.string().trim().max(80)).max(30).optional().default([]),
    image: mediaSchema.optional(),
    status: z.enum(["draft", "published", "archived"]).optional().default("draft"),
    sortOrder: z.coerce.number().int().min(0).max(100_000).optional().default(0),
    featured: z.boolean().optional().default(false),
    seo: seoSchema.optional().default({ title: "", description: "", keywords: [], noIndex: false }),
  })
  .strict();

const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
  q: z.string().trim().max(100).optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
});

export async function GET(request: Request) {
  try {
    await requireAdmin("services:read");
    const url = new URL(request.url);
    const parsed = listQuerySchema.safeParse(Object.fromEntries(url.searchParams.entries()));
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid service query parameters." } },
        { status: 400 },
      );
    }

    const query = parseCollectionQuery(
      { page: parsed.data.page, limit: parsed.data.limit, sortBy: "sortOrder", order: "asc", q: parsed.data.q },
      ["sortOrder", "title", "createdAt"],
    );

    const filter = {
      ...(parsed.data.status ? { status: parsed.data.status } : {}),
      ...(query.search
        ? buildLiteralSearchFilter(Service.schema, ["title", "summary"], query.search)
        : {}),
    };

    await connectToDatabase();
    const [items, total] = await Promise.all([
      Service.find(filter)
        .populate("category", "name slug")
        .sort({ sortOrder: 1, createdAt: -1 })
        .skip(query.skip)
        .limit(query.limit)
        .lean(),
      Service.countDocuments(filter),
    ]);

    return NextResponse.json(
      { items, page: query.page, limit: query.limit, total },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Request origin is not allowed." } },
      { status: 403 },
    );
  }

  try {
    const { data, errorResponse } = await readJsonBody(request, 131_072);
    if (errorResponse) return errorResponse;

    const body = createServiceSchema.parse(data);
    await requireAdmin(body.status === "published" ? "services:publish" : "services:write");

    await connectToDatabase();
    const created = await Service.create({
      ...body,
      slug: slugify(body.slug || body.title),
      publishedAt: body.status === "published" ? new Date() : undefined,
    });

    return NextResponse.json(
      { item: created },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid service payload." } },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
