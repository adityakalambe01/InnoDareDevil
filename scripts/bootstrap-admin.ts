import bcrypt from "bcryptjs";
import { z } from "zod";
import { AdminUser, Role } from "../src/models";
import { ADMIN_PERMISSIONS } from "../src/lib/auth/permission-list";
import { connectToDatabase } from "../src/lib/mongodb";

const bootstrapSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(12).max(72),
});

async function main() {
  if (process.env.ALLOW_ADMIN_BOOTSTRAP !== "1") {
    throw new Error("Bootstrap blocked. Set ALLOW_ADMIN_BOOTSTRAP=1 explicitly for this one-time operation.");
  }

  const { email, password } = bootstrapSchema.parse({
    email: process.env.BOOTSTRAP_ADMIN_EMAIL,
    password: process.env.BOOTSTRAP_ADMIN_PASSWORD,
  });
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Bootstrap password must be at most 72 UTF-8 bytes for bcrypt.");
  }

  const resetMode =
    process.argv.includes("--reset") || process.env.RESET_ADMIN_PASSWORD === "1";

  await connectToDatabase();
  const existingAny = await AdminUser.exists({});
  if (existingAny && !resetMode) {
    throw new Error(
      "Bootstrap refused: an admin account already exists. Use `npm run auth:reset` (or --reset) to reset from env.",
    );
  }

  const roleDefinitions = [
    { name: "Super Admin", description: "System administrator with all configured permissions.", permissions: [...ADMIN_PERMISSIONS] },
    {
      name: "Admin",
      description: "Manages content and operations, excluding users, roles, and audit administration.",
      permissions: ADMIN_PERMISSIONS.filter((permission) => !["users:read", "users:write", "roles:read", "roles:write", "audit:read"].includes(permission)),
    },
    {
      name: "Content Manager",
      description: "Creates and publishes public content and manages media.",
      permissions: ADMIN_PERMISSIONS.filter((permission) => /^(dashboard|services|products|portfolio|blog|testimonials|faqs|media|navigation):/.test(permission) && !permission.endsWith(":delete")),
    },
    {
      name: "Editor",
      description: "Drafts and edits public content without publishing or deletion permissions.",
      permissions: ADMIN_PERMISSIONS.filter((permission) => /^(dashboard|services|products|portfolio|blog|testimonials|faqs):/.test(permission) && !permission.endsWith(":publish") && !permission.endsWith(":delete")),
    },
  ] as const;

  for (const definition of roleDefinitions) {
    await Role.updateOne(
      { name: definition.name },
      { $setOnInsert: { ...definition, isSystem: true } },
      { upsert: true, runValidators: true },
    );
  }
  const role = await Role.findOne({ name: "Super Admin" }).orFail();

  const passwordHash = await bcrypt.hash(password, 12);
  const existingByEmail = await AdminUser.findOne({ email });

  if (existingByEmail) {
    existingByEmail.passwordHash = passwordHash;
    existingByEmail.status = "active";
    existingByEmail.passwordChangedAt = new Date();
    if (!existingByEmail.roles.some((r: { toString(): string }) => r.toString() === role._id.toString())) {
      existingByEmail.roles.push(role._id);
    }
    await existingByEmail.save();
    console.info(`Reset password and activated Super Admin account for ${email}.`);
    return;
  }

  await AdminUser.create({
    name: process.env.BOOTSTRAP_ADMIN_NAME?.trim() || "InnoDareDevil Administrator",
    email,
    passwordHash,
    roles: [role._id],
    status: "active",
    passwordChangedAt: new Date(),
  });

  console.info(`Created and activated Super Admin account for ${email}.`);
}

main()
  .catch((error: unknown) => {
    console.error("Admin bootstrap failed:", error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    if (mongoose.default.connection.readyState !== 0) await mongoose.default.disconnect();
  });
