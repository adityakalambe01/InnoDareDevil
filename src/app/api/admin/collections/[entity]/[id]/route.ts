import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { ADMIN_ENTITIES, hasUnsafeMongoKeys } from "@/lib/admin/entity-registry";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { toPublicError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ entity: string; id: string }> },
) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  try {
    const { entity, id } = await context.params;
    const cfg = ADMIN_ENTITIES[entity];
    if (!cfg) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Unknown entity." } }, { status: 404 });
    }
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid ID." } }, { status: 400 });
    }

    await requireAdmin(cfg.writePerm);
    const { data, errorResponse } = await readJsonBody(request, 65_536);
    if (errorResponse) return errorResponse;
    if (!data || typeof data !== "object" || Array.isArray(data) || hasUnsafeMongoKeys(data)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid or unsafe JSON payload." } }, { status: 400 });
    }

    const sanitized = { ...(data as Record<string, unknown>) };
    delete sanitized.passwordHash;

    await connectToDatabase();
    const updated = await cfg.model
      .findByIdAndUpdate(id, { $set: sanitized }, { new: true, runValidators: true })
      .select(cfg.select)
      .lean();

    if (!updated) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Record not found." } }, { status: 404 });
    }
    return NextResponse.json({ item: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ entity: string; id: string }> },
) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  try {
    const { entity, id } = await context.params;
    const cfg = ADMIN_ENTITIES[entity];
    if (!cfg || !cfg.allowDelete) {
      return NextResponse.json({ error: { code: "FORBIDDEN", message: "Deletion is not permitted for this entity." } }, { status: 403 });
    }
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid ID." } }, { status: 400 });
    }

    await requireAdmin(cfg.deletePerm ?? cfg.writePerm);
    await connectToDatabase();
    const deleted = await cfg.model.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Record not found." } }, { status: 404 });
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
