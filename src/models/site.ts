import mongoose, { Schema } from "mongoose";
import { isSafeHttpsUrl, modelFor } from "./common";

const mediaAssetSchema = new Schema(
  {
    provider: { type: String, enum: ["cloudinary", "s3", "other"], required: true },
    providerAssetId: { type: String, required: true, trim: true, maxlength: 300 },
    url: { type: String, required: true, trim: true, maxlength: 2048, validate: { validator: isSafeHttpsUrl, message: "Media URLs must use HTTPS without credentials." } },
    secureUrl: { type: String, required: true, trim: true, maxlength: 2048, validate: { validator: isSafeHttpsUrl, message: "Media URLs must use HTTPS without credentials." } },
    resourceType: { type: String, enum: ["image", "video", "raw"], required: true },
    format: { type: String, trim: true, lowercase: true, maxlength: 20 },
    mimeType: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    byteSize: { type: Number, required: true, min: 1, max: 100_000_000 },
    width: { type: Number, min: 1, max: 100_000 },
    height: { type: Number, min: 1, max: 100_000 },
    alt: { type: String, trim: true, maxlength: 300, default: "" },
    uploadedBy: { type: Schema.Types.ObjectId, ref: "AdminUser" },
  },
  { timestamps: true, strict: "throw" },
);
mediaAssetSchema.index({ provider: 1, providerAssetId: 1 }, { unique: true });
mediaAssetSchema.index({ uploadedBy: 1, createdAt: -1 });

const siteSettingSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
      enum: [
        "site.name",
        "site.tagline",
        "site.description",
        "contact.email",
        "contact.phone",
        "contact.location",
        "social.linkedin",
        "social.github",
        "social.instagram",
        "seo.defaultTitle",
        "seo.defaultDescription",
        "site.maintenanceEnabled",
        "site.maintenanceMessage",
        "site.maintenanceEta",
        "home.hero",
        "home.marquee",
        "home.ethos",
        "home.industries",
        "home.technologies",
        "home.process",
        "home.squadBenefits",
        "page.about",
        "page.services",
        "page.products",
        "page.work",
        "page.insights",
        "page.industries",
        "page.contact",
        "page.indichatOrg",
      ],
    },
    value: { type: String, required: true, trim: true, maxlength: 100_000 },
  },
  { timestamps: true, strict: "throw" },
);
siteSettingSchema.index({ key: 1 }, { unique: true });

const navigationItemSchema = new Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 100 },
    href: { type: String, required: true, trim: true, maxlength: 2048 },
    target: { type: String, enum: ["_self", "_blank"], default: "_self" },
    parent: { type: Schema.Types.ObjectId, ref: "NavigationItem", default: null },
    sortOrder: { type: Number, min: 0, max: 100_000, default: 0 },
    status: { type: String, enum: ["active", "inactive"], default: "active", index: true },
  },
  { timestamps: true, strict: "throw" },
);
navigationItemSchema.index({ parent: 1, status: 1, sortOrder: 1 });
navigationItemSchema.pre("validate", function () {
  const value = this.href;
    if (/^\/(?!\/)[^\\\u0000-\u001f]*$/.test(value)) return;
  try {
      if (!isSafeHttpsUrl(value)) this.invalidate("href", "External navigation links must use HTTPS without credentials.");
  } catch {
    this.invalidate("href", "Navigation links must be local paths or valid HTTPS URLs.");
  }
});

const faqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true, maxlength: 500 },
    answer: { type: String, required: true, maxlength: 20_000 },
    category: { type: String, trim: true, maxlength: 120 },
    sortOrder: { type: Number, min: 0, max: 100_000, default: 0 },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft" },
  },
  { timestamps: true, strict: "throw" },
);
faqSchema.index({ status: 1, category: 1, sortOrder: 1 });

export const MediaAsset = modelFor("MediaAsset", mediaAssetSchema);
export const SiteSetting = modelFor("SiteSetting", siteSettingSchema);
export const NavigationItem = modelFor("NavigationItem", navigationItemSchema);
export const FAQ = modelFor("FAQ", faqSchema);

export type MediaAssetDocument = mongoose.InferSchemaType<typeof mediaAssetSchema>;
