import mongoose, { Schema } from "mongoose";
import { addSlugGeneration, isSafeHttpsUrl, mediaRefSchema, modelFor, seoSchema, slugField } from "./common";

const productFeatureSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  { _id: false },
);

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    slug: slugField(),
    summary: { type: String, required: true, trim: true, maxlength: 500 },
    description: { type: String, required: true, maxlength: 100_000 },
    categories: [{ type: Schema.Types.ObjectId, ref: "ProductCategory" }],
    lifecycleStatus: {
      type: String,
      enum: ["concept", "in-development", "upcoming", "beta", "live", "discontinued"],
      required: true,
      default: "concept",
      index: true,
    },
    publicationStatus: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    publishedAt: { type: Date },
    features: { type: [productFeatureSchema], default: [] },
    technologies: { type: [{ type: String, trim: true, maxlength: 80 }], default: [] },
    media: { type: [mediaRefSchema], default: [] },
    pricing: {
      model: { type: String, enum: ["free", "one-time", "subscription", "custom", "unannounced"], default: "unannounced" },
      startingPrice: { type: Number, min: 0 },
      currency: { type: String, uppercase: true, trim: true, minlength: 3, maxlength: 3 },
      note: { type: String, trim: true, maxlength: 300 },
    },
    productUrl: { type: String, trim: true, maxlength: 2048, validate: { validator: (value?: string) => !value || isSafeHttpsUrl(value), message: "Product URL must use HTTPS without credentials." } },
    featured: { type: Boolean, default: false },
    sortOrder: { type: Number, min: 0, max: 100_000, default: 0 },
    seo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true, strict: "throw" },
);
productSchema.index({ slug: 1 }, { unique: true });
productSchema.index({ publicationStatus: 1, lifecycleStatus: 1, publishedAt: -1 });
productSchema.index({ featured: 1, publicationStatus: 1, sortOrder: 1 });
productSchema.index({ categories: 1, publicationStatus: 1 });
productSchema.pre("validate", function () {
  if (this.publicationStatus === "published" && !this.publishedAt) this.publishedAt = new Date();
  if (this.lifecycleStatus !== "live" && this.productUrl) {
    this.invalidate("productUrl", "A public product URL is only allowed for live products.");
  }
});
addSlugGeneration(productSchema, "name");

export const Product = modelFor("Product", productSchema);
export type ProductDocument = mongoose.InferSchemaType<typeof productSchema>;
