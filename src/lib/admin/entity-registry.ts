import type { Model } from "mongoose";
import type { AdminPermission } from "@/lib/auth/permission-list";
import {
  AdminUser,
  Career,
  FAQ,
  JobApplication,
  MediaAsset,
  NavigationItem,
  Role,
  SiteSetting,
  Testimonial,
} from "@/models";

export function hasUnsafeMongoKeys(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  if (Array.isArray(value)) return value.some(hasUnsafeMongoKeys);
  for (const [k, v] of Object.entries(value)) {
    if (k.startsWith("$") || k.includes(".")) return true;
    if (hasUnsafeMongoKeys(v)) return true;
  }
  return false;
}

export interface EntityConfig {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: Model<any>;
  readPerm: AdminPermission;
  writePerm: AdminPermission;
  deletePerm?: AdminPermission;
  searchFields: readonly [string, ...string[]];
  select: string;
  defaultSort: string;
  allowCreate: boolean;
  allowDelete: boolean;
}

export const ADMIN_ENTITIES: Record<string, EntityConfig> = {
  faqs: {
    model: FAQ,
    readPerm: "faqs:read",
    writePerm: "faqs:write",
    deletePerm: "faqs:delete",
    searchFields: ["question", "answer", "category"],
    select: "question answer category status sortOrder createdAt updatedAt",
    defaultSort: "sortOrder",
    allowCreate: true,
    allowDelete: true,
  },
  testimonials: {
    model: Testimonial,
    readPerm: "testimonials:read",
    writePerm: "testimonials:write",
    deletePerm: "testimonials:delete",
    searchFields: ["quote", "authorName", "companyName"],
    select: "quote authorName authorRole companyName publicationApproved status sortOrder createdAt",
    defaultSort: "sortOrder",
    allowCreate: true,
    allowDelete: true,
  },
  careers: {
    model: Career,
    readPerm: "careers:read",
    writePerm: "careers:write",
    searchFields: ["title", "location", "summary"],
    select: "title slug location employmentType summary status closesAt createdAt",
    defaultSort: "createdAt",
    allowCreate: true,
    allowDelete: true,
  },
  applications: {
    model: JobApplication,
    readPerm: "applications:read",
    writePerm: "applications:update",
    searchFields: ["applicantName", "applicantEmail"],
    select: "career applicantName applicantEmail status createdAt",
    defaultSort: "createdAt",
    allowCreate: false,
    allowDelete: false,
  },
  navigation: {
    model: NavigationItem,
    readPerm: "navigation:read",
    writePerm: "navigation:write",
    searchFields: ["label", "href", "location"],
    select: "label href location sortOrder isExternal status createdAt",
    defaultSort: "sortOrder",
    allowCreate: true,
    allowDelete: true,
  },
  settings: {
    model: SiteSetting,
    readPerm: "settings:read",
    writePerm: "settings:write",
    searchFields: ["key", "group"],
    select: "key group value isPublic updatedAt",
    defaultSort: "key",
    allowCreate: true,
    allowDelete: true,
  },
  media: {
    model: MediaAsset,
    readPerm: "media:read",
    writePerm: "media:write",
    searchFields: ["filename", "url", "alt"],
    select: "filename url mimeType sizeBytes alt createdAt",
    defaultSort: "createdAt",
    allowCreate: true,
    allowDelete: true,
  },
  users: {
    model: AdminUser,
    readPerm: "users:read",
    writePerm: "users:write",
    searchFields: ["name", "email"],
    select: "name email status roles lastLoginAt createdAt",
    defaultSort: "createdAt",
    allowCreate: false,
    allowDelete: false,
  },
  roles: {
    model: Role,
    readPerm: "roles:read",
    writePerm: "roles:write",
    searchFields: ["name", "slug"],
    select: "name slug permissions isSystem createdAt",
    defaultSort: "name",
    allowCreate: true,
    allowDelete: true,
  },
};
