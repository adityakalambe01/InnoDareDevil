import mongoose, { Schema } from "mongoose";
import { addSlugGeneration, mediaRefSchema, modelFor, seoSchema, slugField } from "./common";

const blogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: slugField(),
    excerpt: { type: String, required: true, trim: true, maxlength: 500 },
    content: { type: String, required: true, maxlength: 500_000 },
    contentFormat: { type: String, enum: ["markdown", "plain-text"], default: "markdown" },
    category: { type: Schema.Types.ObjectId, ref: "BlogCategory", required: true },
    tags: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
    author: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true, index: true },
    featuredImage: { type: mediaRefSchema },
    status: { type: String, enum: ["draft", "scheduled", "published", "archived"], default: "draft" },
    scheduledAt: { type: Date },
    publishedAt: { type: Date },
    relatedPosts: [{ type: Schema.Types.ObjectId, ref: "BlogPost" }],
    seo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true, strict: "throw" },
);
blogPostSchema.index({ slug: 1 }, { unique: true });
blogPostSchema.index({ status: 1, publishedAt: -1 });
blogPostSchema.index({ status: 1, scheduledAt: 1 });
blogPostSchema.index({ category: 1, status: 1, publishedAt: -1 });
blogPostSchema.index({ tags: 1, status: 1 });
blogPostSchema.path("relatedPosts").validate((ids: unknown[]) => ids.length <= 10, "At most 10 related posts are allowed.");
blogPostSchema.pre("validate", function () {
  if (this.status === "scheduled" && !this.scheduledAt) {
    this.invalidate("scheduledAt", "Scheduled posts require a scheduled date.");
  }
  if (this.status === "published" && !this.publishedAt) this.publishedAt = new Date();
});
addSlugGeneration(blogPostSchema, "title");

const testimonialSchema = new Schema(
  {
    quote: { type: String, required: true, trim: true, maxlength: 5000 },
    authorName: { type: String, required: true, trim: true, maxlength: 120 },
    authorRole: { type: String, trim: true, maxlength: 120 },
    companyName: { type: String, trim: true, maxlength: 160 },
    publicationApproved: { type: Boolean, required: true, default: false },
    portrait: { type: mediaRefSchema },
    status: { type: String, enum: ["draft", "approved", "archived"], default: "draft" },
    sortOrder: { type: Number, min: 0, max: 100_000, default: 0 },
  },
  { timestamps: true, strict: "throw" },
);
testimonialSchema.index({ status: 1, sortOrder: 1 });
testimonialSchema.pre("validate", function () {
  if (this.status === "approved" && !this.publicationApproved) {
    this.invalidate("publicationApproved", "Testimonials require publication approval.");
  }
});

export const BlogPost = modelFor("BlogPost", blogPostSchema);
export const Testimonial = modelFor("Testimonial", testimonialSchema);
export type BlogPostDocument = mongoose.InferSchemaType<typeof blogPostSchema>;
export type TestimonialDocument = mongoose.InferSchemaType<typeof testimonialSchema>;
