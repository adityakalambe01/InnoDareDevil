import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Service } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const updateServiceSchema = z
  .object({
    title: z.string().trim().min(2).max(160).optional(),
    slug: z.string().trim().min(2).max(160).optional(),
    summary: z.string().trim().min(10).max(500).optional(),
    body: z.string().trim().min(10).max(100_000).optional(),
    category: z.string().refine((v) => mongoose.isValidObjectId(v), "Invalid category ID").optional(),
    features: z
      .array(
        z.object({
          title: z.string().trim().min(1).max(140),
          description: z.string().trim().max(1000).optional().default(""),
          icon: z.string().trim().max(80).optional().default(""),
        }).strict(),
      )
      .max(30)
      .optional(),
    technologies: z.array(z.string().trim().max(80)).max(30).optional(),
    image: z.object({ url: z.string().trim().url().max(2048), alt: z.string().trim().max(300).optional().default("") }).strict().nullable().optional(),
    status: z.enum(["draft", "published", "archived"]).optional(),
    sortOrder: z.coerce.number().int().min(0).max(100_000).optional(),
    featured: z.boolean().optional(),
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
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Request origin is not allowed." } },
      { status: 403 },
    );
  }

  try {
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid service ID." } },
        { status: 400 },
      );
    }

    const { data, errorResponse } = await readJsonBody(request, 131_072);
    if (errorResponse) return errorResponse;

    const body = updateServiceSchema.parse(data);
    await requireAdmin(body.status === "published" ? "services:publish" : "services:write");

    const update: Record<string, unknown> = { ...body };
    if (body.slug) update.slug = slugify(body.slug);
    if (body.status === "published") update.publishedAt = new Date();
    if (body.image === null) {
      delete update.image;
    }

    await connectToDatabase();
    const updated = await Service.findByIdAndUpdate(
      id,
      body.image === null ? { $set: update, $unset: { image: 1 } } : { $set: update },
      { new: true, runValidators: true },
    )
      .populate("category", "name slug")
      .lean();

    if (!updated) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Service not found." } },
        { status: 404 },
      );
    }

    return NextResponse.json({ item: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid service update payload." } },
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

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Request origin is not allowed." } },
      { status: 403 },
    );
  }

  try {
    await requireAdmin("services:delete");
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid service ID." } },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const deleted = await Service.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Service not found." } },
        { status: 404 },
      );
    }

    return NextResponse.json({ deleted: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
