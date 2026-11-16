import mongoose, { Schema } from "mongoose";
import { modelFor } from "./common";

const roleSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, trim: true, maxlength: 500, default: "" },
    permissions: { type: [String], default: [] },
    isSystem: { type: Boolean, default: false, immutable: true },
  },
  { timestamps: true, strict: "throw" },
);
roleSchema.index({ name: 1 }, { unique: true });

const adminUserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    passwordHash: { type: String, required: true, select: false },
    roles: { type: [{ type: Schema.Types.ObjectId, ref: "Role" }], required: true, validate: { validator: (roles: unknown[]) => roles.length > 0, message: "An admin user must have at least one role." } },
    status: { type: String, enum: ["active", "suspended", "disabled"], default: "active", index: true },
    lastLoginAt: { type: Date },
    passwordChangedAt: { type: Date },
  },
  { timestamps: true, strict: "throw" },
);
adminUserSchema.index({ email: 1 }, { unique: true });
adminUserSchema.index({ roles: 1 });

const adminSessionSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true, index: true },
    tokenHash: { type: String, required: true, select: false },
    expiresAt: { type: Date, required: true },
    lastSeenAt: { type: Date, default: Date.now },
  },
  { timestamps: true, strict: "throw" },
);
adminSessionSchema.index({ tokenHash: 1 }, { unique: true });
adminSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
adminSessionSchema.index({ user: 1, expiresAt: 1 });

const loginThrottleSchema = new Schema(
  {
    key: { type: String, required: true, select: false },
    attempts: { type: Number, required: true, min: 0, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, strict: "throw" },
);
loginThrottleSchema.index({ key: 1 }, { unique: true });
loginThrottleSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Role = modelFor("Role", roleSchema);
export const AdminUser = modelFor("AdminUser", adminUserSchema);
export const AdminSession = modelFor("AdminSession", adminSessionSchema);
export const LoginThrottle = modelFor("LoginThrottle", loginThrottleSchema);

export type RoleDocument = mongoose.InferSchemaType<typeof roleSchema>;
export type AdminUserDocument = mongoose.InferSchemaType<typeof adminUserSchema>;
