import "server-only";

import { getServerEnvironment } from "@/lib/env";

/** Require same-origin browser requests for cookie-authenticated mutations. */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === getServerEnvironment().appUrl.origin;
  } catch {
    return false;
  }
}
