import { NextResponse } from "next/server";
import { ADMIN_ENTITIES, hasUnsafeMongoKeys } from "@/lib/admin/entity-registry";
import { connectToDatabase } from "@/lib/mongodb";
import { isSameOriginRequest } from "@/lib/auth/csrf";
import { requireAdmin } from "@/lib/auth/permissions";
import { readJsonBody } from "@/lib/http";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { toPublicError } from "@/lib/errors";

export async function GET(
  request: Request,
  context: { params: Promise<{ entity: string }> },
) {
  try {
    const { entity } = await context.params;
    const cfg = ADMIN_ENTITIES[entity];
    if (!cfg) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Unknown entity." } }, { status: 404 });
    }

    await requireAdmin(cfg.readPerm);
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? undefined;
    const order = url.searchParams.get("order") === "desc" ? "desc" : "asc";
    const query = parseCollectionQuery(
      {
        page: url.searchParams.get("page"),
        limit: url.searchParams.get("limit"),
        sortBy: url.searchParams.get("sortBy") ?? cfg.defaultSort,
        order,
        q,
      },
      [cfg.defaultSort, "createdAt", "updatedAt"],
    );

    const filter = query.search
      ? buildLiteralSearchFilter(cfg.model.schema, cfg.searchFields, query.search)
      : {};

    await connectToDatabase();
    const [items, total] = await Promise.all([
      cfg.model.find(filter).select(cfg.select).sort(query.sort).skip(query.skip).limit(query.limit).lean(),
      cfg.model.countDocuments(filter),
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

export async function POST(
  request: Request,
  context: { params: Promise<{ entity: string }> },
) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: { code: "FORBIDDEN", message: "Request origin is not allowed." } }, { status: 403 });
  }
  try {
    const { entity } = await context.params;
    const cfg = ADMIN_ENTITIES[entity];
    if (!cfg || !cfg.allowCreate) {
      return NextResponse.json({ error: { code: "FORBIDDEN", message: "Creation is not permitted for this entity." } }, { status: 403 });
    }

    await requireAdmin(cfg.writePerm);
    const { data, errorResponse } = await readJsonBody(request, 65_536);
    if (errorResponse) return errorResponse;
    if (!data || typeof data !== "object" || Array.isArray(data) || hasUnsafeMongoKeys(data)) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid or unsafe JSON payload." } }, { status: 400 });
    }

    await connectToDatabase();
    const created = await cfg.model.create(data);
    return NextResponse.json({ item: created }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const publicError = toPublicError(error);
    return NextResponse.json(
      { error: { code: publicError.code, message: publicError.message } },
      { status: publicError.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
