import { NextResponse } from "next/server";
import { z } from "zod";
import { ServiceCategory } from "@/models";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";
import { slugify } from "@/lib/slug";

const createCategorySchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    slug: z.string().trim().min(2).max(120).optional(),
    description: z.string().trim().max(2000).optional().default(""),
    sortOrder: z.coerce.number().int().min(0).max(100_000).optional().default(0),
    status: z.enum(["active", "inactive"]).optional().default("active"),
  })
  .strict();

export async function GET() {
  try {
    await requireAdmin("services:read");
    await connectToDatabase();
    const items = await ServiceCategory.find({})
      .select("name slug description sortOrder status createdAt updatedAt")
      .sort({ sortOrder: 1, name: 1 })
      .lean();
    return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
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
    await requireAdmin("services:write");
    const { data, errorResponse } = await readJsonBody(request, 16_384);
    if (errorResponse) return errorResponse;

    const body = createCategorySchema.parse(data);
    const slug = slugify(body.slug || body.name);

    await connectToDatabase();
    const created = await ServiceCategory.create({
      name: body.name,
      slug,
      description: body.description,
      sortOrder: body.sortOrder,
      status: body.status,
    });

    return NextResponse.json(
      { item: created },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid category payload." } },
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
