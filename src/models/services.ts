import mongoose, { Schema } from "mongoose";
import { addSlugGeneration, mediaRefSchema, modelFor, seoSchema, slugField } from "./common";

const serviceFeatureSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    icon: { type: String, trim: true, maxlength: 80 },
  },
  { _id: false },
);

const serviceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: slugField(),
    summary: { type: String, required: true, trim: true, maxlength: 500 },
    body: { type: String, required: true, maxlength: 100_000 },
    category: { type: Schema.Types.ObjectId, ref: "ServiceCategory", required: true },
    features: { type: [serviceFeatureSchema], default: [] },
    technologies: { type: [{ type: String, trim: true, maxlength: 80 }], default: [] },
    image: { type: mediaRefSchema },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    publishedAt: { type: Date },
    sortOrder: { type: Number, min: 0, max: 100_000, default: 0 },
    featured: { type: Boolean, default: false },
    seo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true, strict: "throw" },
);
serviceSchema.index({ slug: 1 }, { unique: true });
serviceSchema.index({ status: 1, sortOrder: 1, publishedAt: -1 });
serviceSchema.index({ category: 1, status: 1 });
serviceSchema.index({ featured: 1, status: 1, sortOrder: 1 });
serviceSchema.pre("validate", function () {
  if (this.status === "published" && !this.publishedAt) this.publishedAt = new Date();
});
addSlugGeneration(serviceSchema, "title");

export const Service = modelFor("Service", serviceSchema);
export type ServiceDocument = mongoose.InferSchemaType<typeof serviceSchema>;
