import "server-only";

import { AppError } from "@/lib/errors";
import { readAdminSession, type AdminPrincipal } from "./session";
import type { AdminPermission } from "./permission-list";

export async function requireAdmin(permission?: AdminPermission): Promise<AdminPrincipal> {
  const principal = await readAdminSession();
  if (!principal) throw new AppError("UNAUTHORIZED", "An authenticated admin session is required.");
  if (permission && !principal.permissions.includes(permission)) {
    throw new AppError("FORBIDDEN", "The admin lacks the required permission.");
  }
  return principal;
}

export type { AdminPermission };
