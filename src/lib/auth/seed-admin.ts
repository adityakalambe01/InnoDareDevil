import bcrypt from "bcryptjs";
import { z } from "zod";
import { AdminUser, Role } from "../../models";
import { ADMIN_PERMISSIONS } from "./permission-list";

const adminEnvSchema = z.object({
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  password: z.string().min(12).max(72),
});

export interface SeedAdminResult {
  action: "created" | "reset" | "skipped";
  email: string;
}

/**
 * Seeds or optionally resets the Super Admin account from environment variables.
 * Reads ADMIN_EMAIL / ADMIN_PASSWORD (falling back to BOOTSTRAP_ADMIN_*),
 * and only resets an existing account when RESET_ADMIN_CREDENTIALS is "true" or "1" (or forceReset is true).
 */
export async function seedAdminFromEnv(options?: { forceReset?: boolean }): Promise<SeedAdminResult> {
  const rawEmail = process.env.ADMIN_EMAIL || process.env.BOOTSTRAP_ADMIN_EMAIL;
  const rawPassword = process.env.ADMIN_PASSWORD || process.env.BOOTSTRAP_ADMIN_PASSWORD;

  if (!rawEmail || !rawPassword) {
    throw new Error("Missing ADMIN_EMAIL / ADMIN_PASSWORD (or BOOTSTRAP_ADMIN_*) in environment.");
  }

  const { email, password } = adminEnvSchema.parse({ email: rawEmail, password: rawPassword });
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Admin password must be at most 72 UTF-8 bytes for bcrypt.");
  }

  const roleDefinitions = [
    {
      name: "Super Admin",
      description: "System administrator with all configured permissions.",
      permissions: [...ADMIN_PERMISSIONS],
    },
    {
      name: "Admin",
      description: "Manages content and operations, excluding users, roles, and audit administration.",
      permissions: ADMIN_PERMISSIONS.filter(
        (p) => !["users:read", "users:write", "roles:read", "roles:write", "audit:read"].includes(p)
      ),
    },
    {
      name: "Content Manager",
      description: "Creates and publishes public content and manages media.",
      permissions: ADMIN_PERMISSIONS.filter(
        (p) => /^(dashboard|services|products|portfolio|blog|testimonials|faqs|media|navigation):/.test(p) && !p.endsWith(":delete")
      ),
    },
    {
      name: "Editor",
      description: "Drafts and edits public content without publishing or deletion permissions.",
      permissions: ADMIN_PERMISSIONS.filter(
        (p) => /^(dashboard|services|products|portfolio|blog|testimonials|faqs):/.test(p) && !p.endsWith(":publish") && !p.endsWith(":delete")
      ),
    },
  ] as const;

  for (const definition of roleDefinitions) {
    await Role.updateOne(
      { name: definition.name },
      { $setOnInsert: { ...definition, isSystem: true } },
      { upsert: true, runValidators: true }
    );
  }

  const superAdminRole = await Role.findOne({ name: "Super Admin" }).orFail();
  const shouldReset =
    Boolean(options?.forceReset) ||
    ["true", "1", "yes"].includes((process.env.RESET_ADMIN_CREDENTIALS || "").trim().toLowerCase());

  const existingByEmail = await AdminUser.findOne({ email });
  const anyAdmin = existingByEmail ?? (await AdminUser.findOne({}));

  if (anyAdmin) {
    if (!shouldReset) {
      return { action: "skipped", email: anyAdmin.email };
    }

    const passwordHash = await bcrypt.hash(password, 12);
    anyAdmin.email = email;
    anyAdmin.name =
      process.env.ADMIN_NAME?.trim() ||
      process.env.BOOTSTRAP_ADMIN_NAME?.trim() ||
      anyAdmin.name ||
      "InnoDareDevil Administrator";
    anyAdmin.passwordHash = passwordHash;
    anyAdmin.status = "active";
    anyAdmin.passwordChangedAt = new Date();
    if (!anyAdmin.roles.some((r: { toString(): string }) => r.toString() === superAdminRole._id.toString())) {
      anyAdmin.roles.push(superAdminRole._id);
    }
    await anyAdmin.save();
    return { action: "reset", email };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await AdminUser.create({
    name:
      process.env.ADMIN_NAME?.trim() ||
      process.env.BOOTSTRAP_ADMIN_NAME?.trim() ||
      "InnoDareDevil Administrator",
    email,
    passwordHash,
    roles: [superAdminRole._id],
    status: "active",
    passwordChangedAt: new Date(),
  });

  return { action: "created", email };
}
