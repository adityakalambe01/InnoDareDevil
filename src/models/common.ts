import mongoose, { Schema, type Model } from "mongoose";
import { slugify } from "../lib/slug";

export const seoSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 70 },
    description: { type: String, trim: true, maxlength: 180 },
    canonicalUrl: { type: String, trim: true, maxlength: 2048 },
    noIndex: { type: Boolean, default: false },
    socialImage: { type: String, trim: true, maxlength: 2048 },
  },
  { _id: false },
);

export const mediaRefSchema = new Schema(
  {
    asset: { type: Schema.Types.ObjectId, ref: "MediaAsset" },
    url: { type: String, trim: true, maxlength: 2048 },
    alt: { type: String, trim: true, maxlength: 300, default: "" },
    caption: { type: String, trim: true, maxlength: 500 },
  },
  { _id: false },
);

export const internalNoteSchema = new Schema(
  {
    body: { type: String, required: true, trim: true, maxlength: 5000 },
    author: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true },
    createdAt: { type: Date, default: Date.now, immutable: true },
  },
  { timestamps: false },
);

export function slugField() {
  return {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 120,
    match: /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u,
  };
}

export function isSafeHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function addSlugGeneration<T>(schema: Schema<T>, sourceField: string): void {
  schema.pre("validate", function () {
    const document = this as unknown as Record<string, unknown>;
    const current = document.slug;
    const source = document[sourceField];
    if ((typeof current !== "string" || current.length === 0) && typeof source === "string") {
      document.slug = slugify(source);
    }
  });
}

export function modelFor<T>(name: string, schema: Schema<T>): Model<T> {
  return mongoose.models[name] ?? mongoose.model<T>(name, schema);
}
