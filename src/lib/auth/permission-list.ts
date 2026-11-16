export const ADMIN_PERMISSIONS = [
  "dashboard:read",
  "services:read", "services:write", "services:publish", "services:delete",
  "products:read", "products:write", "products:publish", "products:delete",
  "portfolio:read", "portfolio:write", "portfolio:publish", "portfolio:delete",
  "blog:read", "blog:write", "blog:publish", "blog:delete",
  "testimonials:read", "testimonials:write", "testimonials:publish", "testimonials:delete",
  "faqs:read", "faqs:write", "faqs:publish", "faqs:delete",
  "inquiries:read", "inquiries:update",
  "careers:read", "careers:write", "applications:read", "applications:update",
  "subscribers:read", "subscribers:update", "subscribers:delete",
  "media:read", "media:write",
  "navigation:read", "navigation:write",
  "settings:read", "settings:write",
  "users:read", "users:write", "roles:read", "roles:write",
  "audit:read",
] as const;

export type AdminPermission = (typeof ADMIN_PERMISSIONS)[number];
