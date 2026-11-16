import mongoose, { Schema } from "mongoose";
import { addSlugGeneration, modelFor, slugField } from "./common";

function createCategorySchema(options: { withDescription?: boolean; withStatus?: boolean } = {}) {
  const fields: Record<string, unknown> = {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: slugField(),
    sortOrder: { type: Number, min: 0, max: 100_000, default: 0 },
  };
  if (options.withDescription) fields.description = { type: String, trim: true, maxlength: 2000, default: "" };
  if (options.withStatus) fields.status = { type: String, enum: ["active", "inactive"], default: "active" };

  const schema = new Schema<Record<string, unknown>>(fields as never, { timestamps: true, strict: "throw" });
  schema.index({ slug: 1 }, { unique: true });
  schema.index(options.withStatus ? { status: 1, sortOrder: 1, name: 1 } : { sortOrder: 1, name: 1 });
  addSlugGeneration(schema, "name");
  return schema;
}

const tagSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, lowercase: true, maxlength: 80 },
    slug: slugField(),
  },
  { timestamps: true, strict: "throw" },
);
tagSchema.index({ slug: 1 }, { unique: true });
addSlugGeneration(tagSchema, "name");

export const ServiceCategory = modelFor("ServiceCategory", createCategorySchema({ withDescription: true, withStatus: true }));
export const ProductCategory = modelFor("ProductCategory", createCategorySchema({ withDescription: true, withStatus: true }));
export const ProjectCategory = modelFor("ProjectCategory", createCategorySchema({ withDescription: true, withStatus: true }));
export const BlogCategory = modelFor("BlogCategory", createCategorySchema({ withDescription: true, withStatus: true }));
export const Tag = modelFor("Tag", tagSchema);

export type ServiceCategoryDocument = mongoose.InferSchemaType<ReturnType<typeof createCategorySchema>>;
