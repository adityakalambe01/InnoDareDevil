import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { PortfolioProject } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const createProjectSchema = z
  .object({
    title: z.string().trim().min(2).max(180),
    slug: z.string().trim().min(2).max(180).optional(),
    summary: z.string().trim().min(10).max(500),
    challenge: z.string().trim().min(10).max(20_000),
    solution: z.string().trim().min(10).max(20_000),
    results: z.string().trim().max(20_000).optional().default(""),
    clientName: z.string().trim().max(160).optional(),
    clientNameApproved: z.boolean().optional().default(false),
    categories: z.array(z.string().refine((v) => mongoose.isValidObjectId(v))).max(20).optional().default([]),
    screenshots: z.array(z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict()).max(15).optional().default([]),
    technologies: z.array(z.string().trim().max(80)).max(30).optional().default([]),
    projectUrl: z.string().trim().max(2048).optional(),
    featured: z.boolean().optional().default(false),
    isSample: z.boolean().optional().default(false),
    status: z.enum(["draft", "published", "archived"]).default("draft"),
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
    await requireAdmin("portfolio:read");
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? undefined;
    const status = url.searchParams.get("status") ?? undefined;
    const query = parseCollectionQuery({ page: url.searchParams.get("page"), limit: url.searchParams.get("limit"), sortBy: "publishedAt", order: "desc", q }, ["publishedAt", "title", "createdAt"]);
    const filter = {
      ...(status ? { status } : {}),
      ...(query.search ? buildLiteralSearchFilter(PortfolioProject.schema, ["title", "summary"], query.search) : {}),
    };
    await connectToDatabase();
    const [items, total] = await Promise.all([
      PortfolioProject.find(filter).populate("categories", "name slug").sort({ createdAt: -1 }).skip(query.skip).limit(query.limit).lean(),
      PortfolioProject.countDocuments(filter),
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
    const body = createProjectSchema.parse(data);
    await requireAdmin(body.status === "published" ? "portfolio:publish" : "portfolio:write");
    if (body.clientName && !body.clientNameApproved) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Client name requires documented approval." } },
        { status: 400 },
      );
    }
    await connectToDatabase();
    const item = await PortfolioProject.create({
      ...body,
      clientName: body.clientNameApproved ? body.clientName : undefined,
      slug: slugify(body.slug || body.title),
      publishedAt: body.status === "published" ? new Date() : undefined,
    });
    return NextResponse.json({ item }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid portfolio project payload." } }, { status: 400 });
    }
    const publicError = toPublicError(error);
    return NextResponse.json({ error: { code: publicError.code, message: publicError.message } }, { status: publicError.status });
  }
}
