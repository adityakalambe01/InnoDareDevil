import { z } from "zod";

const paginationInput = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type Pagination = { page: number; limit: number; skip: number };

export function parsePagination(input: { page?: unknown; limit?: unknown }): Pagination {
  const { page, limit } = paginationInput.parse(input);
  return { page, limit, skip: (page - 1) * limit };
}

export function pageCount(total: number, limit: number): number {
  if (!Number.isFinite(total) || total < 0) throw new RangeError("total must be a non-negative finite number");
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError("limit must be a positive integer");
  return Math.ceil(total / limit);
}
