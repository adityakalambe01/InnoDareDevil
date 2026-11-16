import mongoose, { Schema } from "mongoose";
import { addSlugGeneration, modelFor, slugField } from "./common";

const careerSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: slugField(),
    summary: { type: String, required: true, trim: true, maxlength: 500 },
    description: { type: String, required: true, maxlength: 100_000 },
    location: { type: String, trim: true, maxlength: 160 },
    employmentType: { type: String, enum: ["full-time", "part-time", "contract", "internship"], required: true },
    status: { type: String, enum: ["draft", "open", "closed", "archived"], default: "draft" },
    closesAt: { type: Date },
  },
  { timestamps: true, strict: "throw" },
);
careerSchema.index({ slug: 1 }, { unique: true });
careerSchema.index({ status: 1, closesAt: 1 });
careerSchema.pre("validate", function () {
  if (this.status === "open" && this.closesAt && this.closesAt <= new Date()) {
    this.invalidate("closesAt", "An open role must have a future closing date.");
  }
});
addSlugGeneration(careerSchema, "title");

const jobApplicationSchema = new Schema(
  {
    career: { type: Schema.Types.ObjectId, ref: "Career", required: true },
    fullName: { type: String, required: true, trim: true, maxlength: 160 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    phone: { type: String, trim: true, maxlength: 40 },
    resume: { type: Schema.Types.ObjectId, ref: "MediaAsset", required: true },
    coverLetter: { type: String, trim: true, maxlength: 20_000 },
    answers: [{ question: { type: String, required: true, maxlength: 500 }, answer: { type: String, required: true, maxlength: 5000 } }],
    status: { type: String, enum: ["new", "reviewing", "interview", "rejected", "hired", "withdrawn"], default: "new", index: true },
    internalNotes: [{ body: { type: String, required: true, trim: true, maxlength: 5000 }, author: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true }, createdAt: { type: Date, default: Date.now } }],
    consentedAt: { type: Date, required: true },
  },
  { timestamps: true, strict: "throw" },
);
jobApplicationSchema.index({ career: 1, status: 1, createdAt: -1 });
jobApplicationSchema.index({ email: 1, createdAt: -1 });

export const Career = modelFor("Career", careerSchema);
export const JobApplication = modelFor("JobApplication", jobApplicationSchema);
export type CareerDocument = mongoose.InferSchemaType<typeof careerSchema>;
