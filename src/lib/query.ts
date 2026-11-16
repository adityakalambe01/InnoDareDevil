import { z } from "zod";
import mongoose, { type Schema } from "mongoose";
import { parsePagination } from "@/lib/pagination";

export function parseCollectionQuery(input: Record<string, unknown>, sortFields: readonly [string, ...string[]]) {
  const schema = z.object({
    page: z.unknown().optional(),
    limit: z.unknown().optional(),
    q: z.string().trim().max(100).optional(),
    sortBy: z.enum(sortFields).default(sortFields[0]),
    order: z.enum(["asc", "desc"]).default("desc"),
  }).strip();
  const parsed = schema.parse(input);
  const pagination = parsePagination({ page: parsed.page, limit: parsed.limit });
  const direction: 1 | -1 = parsed.order === "asc" ? 1 : -1;
  const sort: Record<string, 1 | -1> = { [parsed.sortBy]: direction, _id: direction };

  return {
    ...pagination,
    search: parsed.q || undefined,
    sort,
  };
}

export function escapeRegexLiteral(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Build a literal case-insensitive search only over server-selected string fields. */
export function buildLiteralSearchFilter(schema: Schema, fields: readonly [string, ...string[]], term: string) {
  const normalizedTerm = term.trim().slice(0, 100);
  if (!normalizedTerm) return {};

  for (const field of fields) {
    if (schema.path(field)?.instance !== "String") {
      throw new Error(`Search field is not a string schema path: ${field}`);
    }
  }

  // The expression is constructed here from escaped, bounded text; trust it explicitly because
  // the connection enables Mongoose sanitizeFilter globally.
  const expression = mongoose.trusted({ $regex: escapeRegexLiteral(normalizedTerm), $options: "i" });
  return { $or: fields.map((field) => ({ [field]: expression })) };
}
