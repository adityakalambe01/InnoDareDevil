import mongoose, { Schema } from "mongoose";
import { addSlugGeneration, isSafeHttpsUrl, mediaRefSchema, modelFor, seoSchema, slugField } from "./common";

const portfolioProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: slugField(),
    summary: { type: String, required: true, trim: true, maxlength: 500 },
    challenge: { type: String, required: true, maxlength: 20_000 },
    solution: { type: String, required: true, maxlength: 20_000 },
    results: { type: String, maxlength: 20_000, default: "" },
    clientName: { type: String, trim: true, maxlength: 160 },
    clientNameApproved: { type: Boolean, default: false },
    categories: [{ type: Schema.Types.ObjectId, ref: "ProjectCategory" }],
    screenshots: { type: [mediaRefSchema], default: [] },
    technologies: { type: [{ type: String, trim: true, maxlength: 80 }], default: [] },
    projectUrl: { type: String, trim: true, maxlength: 2048, validate: { validator: (value?: string) => !value || isSafeHttpsUrl(value), message: "Project URL must use HTTPS without credentials." } },
    featured: { type: Boolean, default: false },
    isSample: { type: Boolean, default: false },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
    publishedAt: { type: Date },
    seo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true, strict: "throw" },
);
portfolioProjectSchema.index({ slug: 1 }, { unique: true });
portfolioProjectSchema.index({ status: 1, publishedAt: -1 });
portfolioProjectSchema.index({ featured: 1, status: 1, publishedAt: -1 });
portfolioProjectSchema.index({ categories: 1, status: 1 });
portfolioProjectSchema.pre("validate", function () {
  if (this.status === "published" && !this.publishedAt) this.publishedAt = new Date();
  if (this.clientName && !this.clientNameApproved) {
    this.invalidate("clientName", "Client names require documented publication approval.");
  }
});
addSlugGeneration(portfolioProjectSchema, "title");

export const PortfolioProject = modelFor("PortfolioProject", portfolioProjectSchema);
export type PortfolioProjectDocument = mongoose.InferSchemaType<typeof portfolioProjectSchema>;
