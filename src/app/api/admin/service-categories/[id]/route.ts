import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Service, ServiceCategory } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const updateCategorySchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    slug: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().max(2000).optional(),
    sortOrder: z.coerce.number().int().min(0).max(100_000).optional(),
    status: z.enum(["active", "inactive"]).optional(),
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
    await requireAdmin("services:write");
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid category ID." } },
        { status: 400 },
      );
    }

    const { data, errorResponse } = await readJsonBody(request, 16_384);
    if (errorResponse) return errorResponse;

    const body = updateCategorySchema.parse(data);
    const update: Record<string, unknown> = { ...body };
    if (body.slug) update.slug = slugify(body.slug);

    await connectToDatabase();
    const updated = await ServiceCategory.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true },
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Category not found." } },
        { status: 404 },
      );
    }

    return NextResponse.json({ item: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid category update." } },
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
        { error: { code: "VALIDATION_ERROR", message: "Invalid category ID." } },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const inUse = await Service.countDocuments({ category: id });
    if (inUse > 0) {
      return NextResponse.json(
        { error: { code: "CONFLICT", message: "Cannot delete a category that is assigned to services." } },
        { status: 409 },
      );
    }

    const deleted = await ServiceCategory.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Category not found." } },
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
