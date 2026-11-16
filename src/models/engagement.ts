import mongoose, { Schema } from "mongoose";
import { internalNoteSchema, modelFor } from "./common";

const inquiryStatuses = ["new", "contacted", "in-discussion", "proposal-sent", "converted", "rejected", "closed"];

function createInquirySchema(projectFields = false) {
  const fields: Record<string, unknown> = {
    fullName: { type: String, required: true, trim: true, maxlength: 160 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    phone: { type: String, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 180 },
    message: { type: String, required: true, trim: true, maxlength: 20_000 },
    attachments: [{ type: Schema.Types.ObjectId, ref: "MediaAsset" }],
    status: { type: String, enum: inquiryStatuses, default: "new" },
    internalNotes: { type: [internalNoteSchema], default: [] },
    source: { type: String, trim: true, maxlength: 120 },
    consentedAt: { type: Date, required: true },
  };

  if (projectFields) {
    fields.projectType = { type: String, required: true, trim: true, maxlength: 120 };
    fields.budget = { type: String, trim: true, maxlength: 80 };
    fields.timeline = { type: String, trim: true, maxlength: 120 };
  }

  const schema = new Schema<Record<string, unknown>>(fields as never, { timestamps: true, strict: "throw" });
  schema.index({ status: 1, createdAt: -1 });
  schema.index({ email: 1, createdAt: -1 });
  return schema;
}

const newsletterSubscriberSchema = new Schema(
  {
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    status: { type: String, enum: ["active", "unsubscribed", "bounced"], default: "active" },
    consentedAt: { type: Date, required: true },
    unsubscribedAt: { type: Date },
    unsubscribeTokenHash: { type: String, select: false },
    source: { type: String, trim: true, maxlength: 120 },
  },
  { timestamps: true, strict: "throw" },
);
newsletterSubscriberSchema.index({ email: 1 }, { unique: true });
newsletterSubscriberSchema.index({ status: 1, createdAt: -1 });

export const ContactInquiry = modelFor("ContactInquiry", createInquirySchema());
export const ProjectInquiry = modelFor("ProjectInquiry", createInquirySchema(true));
export const NewsletterSubscriber = modelFor("NewsletterSubscriber", newsletterSubscriberSchema);

export type ContactInquiryDocument = mongoose.InferSchemaType<ReturnType<typeof createInquirySchema>>;
