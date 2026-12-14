import "server-only";

import mongoose from "mongoose";
import { connection } from "next/server";
import {
  BlogPost,
  BlogCategory,
  Career,
  FAQ,
  PortfolioProject,
  Product,
  ProductCategory,
  Service,
  ServiceCategory,
  SiteSetting,
  ProjectCategory,
  Testimonial,
} from "@/models";
import { buildLiteralSearchFilter, parseCollectionQuery } from "@/lib/query";
import { connectToDatabase } from "@/lib/mongodb";
import {
  DEFAULT_HOME_ETHOS,
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_INDUSTRIES,
  DEFAULT_HOME_MARQUEE,
  DEFAULT_HOME_PROCESS,
  DEFAULT_HOME_SQUAD_BENEFITS,
  DEFAULT_HOME_TECHNOLOGIES,
} from "@/lib/site-defaults";

function parseJsonSetting<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function getSiteConfig<T>(key: string, fallback: T): Promise<T> {
  try {
    await connection();
    await connectToDatabase();
    const doc = await SiteSetting.findOne({ key }).select("value").lean();
    return parseJsonSetting(doc?.value, fallback);
  } catch {
    return fallback;
  }
}

function collectionQuery(input: Record<string, unknown>, sortFields: readonly [string, ...string[]], defaultOrder: "asc" | "desc" = "desc") {
  const sortBy = typeof input.sortBy === "string" && sortFields.includes(input.sortBy) ? input.sortBy : sortFields[0];
  const order = input.order === "asc" || input.order === "desc" ? input.order : defaultOrder;
  const q = typeof input.q === "string" ? input.q.slice(0, 100) : undefined;
  return parseCollectionQuery({ ...input, sortBy, order, q }, sortFields);
}

function stringFilter(input: Record<string, unknown>, key: string, maxLength = 120) {
  const value = input[key];
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function listPublishedServices(input: Record<string, unknown> = {}) {
  await connection();
  await connectToDatabase();
  const query = collectionQuery(input, ["sortOrder", "title", "publishedAt"], "asc");
  const categorySlug = stringFilter(input, "category");
  const category = categorySlug ? await ServiceCategory.findOne({ slug: categorySlug, status: "active" }).select("_id").lean() : null;
  const filter = {
    status: "published",
    ...(categorySlug ? { category: category?._id ?? mongoose.trusted({ $in: [] }) } : {}),
    ...(query.search ? buildLiteralSearchFilter(Service.schema, ["title", "summary"], query.search) : {}),
  };
  const sort = query.sort;
  const [items, total] = await Promise.all([
    Service.find(filter).select("title slug summary category image featured sortOrder publishedAt").populate("category", "name slug").sort(sort).skip(query.skip).limit(query.limit).lean(),
    Service.countDocuments(filter),
  ]);
  return { items, page: query.page, limit: query.limit, total };
}

export async function getMaintenanceStatus(): Promise<{
  enabled: boolean;
  message: string;
  eta: string;
}> {
  const defaultMessage =
    "We are performing scheduled infrastructure upgrades to keep InnoDareDevil fast, secure, and reliable. Thank you for your patience.";
  const envEnabled = process.env.MAINTENANCE_MODE?.trim().toLowerCase() === "true";

  if (envEnabled) {
    return {
      enabled: true,
      message: process.env.MAINTENANCE_MESSAGE?.trim() || defaultMessage,
      eta: process.env.MAINTENANCE_ETA?.trim() || "",
    };
  }

  try {
    await connection();
    await connectToDatabase();
    const docs = await SiteSetting.find({
      key: {
        $in: [
          "site.maintenanceEnabled",
          "site.maintenanceMessage",
          "site.maintenanceEta",
        ],
      },
    })
      .select("key value")
      .lean();

    const map = new Map(docs.map((d) => [d.key, d.value]));
    return {
      enabled: map.get("site.maintenanceEnabled") === "true",
      message: map.get("site.maintenanceMessage") || defaultMessage,
      eta: map.get("site.maintenanceEta") || "",
    };
  } catch {
    return { enabled: false, message: defaultMessage, eta: "" };
  }
}

export async function getHomeContent() {
  await connection();
  await connectToDatabase();
  const [services, products, projects, posts, testimonials, faqs, settingsDocs] = await Promise.all([
    Service.find({ status: "published" }).select("title slug summary sortOrder").sort({ sortOrder: 1, _id: 1 }).limit(6).lean(),
    Product.find({ publicationStatus: "published", featured: true }).select("name slug summary lifecycleStatus").sort({ sortOrder: 1, _id: 1 }).limit(4).lean(),
    PortfolioProject.find({ status: "published", featured: true }).select("title slug summary isSample").sort({ publishedAt: -1, _id: 1 }).limit(4).lean(),
    BlogPost.find({ status: "published" }).select("title slug excerpt category").populate("category", "name").sort({ publishedAt: -1, _id: 1 }).limit(3).lean(),
    Testimonial.find({ status: "approved", publicationApproved: true }).select("quote authorName authorRole companyName sortOrder").sort({ sortOrder: 1, _id: 1 }).limit(3).lean(),
    FAQ.find({ status: "published" }).select("question answer sortOrder").sort({ sortOrder: 1, _id: 1 }).limit(6).lean(),
    SiteSetting.find({
      key: {
        $in: [
          "home.hero",
          "home.marquee",
          "home.ethos",
          "home.industries",
          "home.technologies",
          "home.process",
          "home.squadBenefits",
        ],
      },
    })
      .select("key value")
      .lean(),
  ]);

  const map = new Map(settingsDocs.map((d) => [d.key, d.value]));
  return {
    services,
    products,
    projects,
    posts,
    testimonials,
    faqs,
    hero: parseJsonSetting(map.get("home.hero"), DEFAULT_HOME_HERO),
    marquee: parseJsonSetting(map.get("home.marquee"), DEFAULT_HOME_MARQUEE),
    ethos: parseJsonSetting(map.get("home.ethos"), DEFAULT_HOME_ETHOS),
    industries: parseJsonSetting(map.get("home.industries"), DEFAULT_HOME_INDUSTRIES),
    technologies: parseJsonSetting(map.get("home.technologies"), DEFAULT_HOME_TECHNOLOGIES),
    process: parseJsonSetting(map.get("home.process"), DEFAULT_HOME_PROCESS),
    squadBenefits: parseJsonSetting(map.get("home.squadBenefits"), DEFAULT_HOME_SQUAD_BENEFITS),
  };
}

export async function getPublishedService(slug: string) {
  await connection();
  await connectToDatabase();
  return Service.findOne({ slug, status: "published" })
    .select("title slug summary body category features technologies image featured publishedAt seo")
    .populate("category", "name slug")
    .lean();
}

export async function listPublishedProducts(input: Record<string, unknown> = {}) {
  await connection();
  await connectToDatabase();
  const query = collectionQuery(input, ["sortOrder", "name", "publishedAt", "lifecycleStatus"], "asc");
  const categorySlug = stringFilter(input, "category");
  const lifecycleStatus = stringFilter(input, "status");
  const category = categorySlug ? await ProductCategory.findOne({ slug: categorySlug, status: "active" }).select("_id").lean() : null;
  const allowedStatuses = ["concept", "in-development", "upcoming", "beta", "live", "discontinued"];
  const filter = {
    publicationStatus: "published",
    ...(categorySlug ? { categories: category?._id ?? mongoose.trusted({ $in: [] }) } : {}),
    ...(allowedStatuses.includes(lifecycleStatus) ? { lifecycleStatus } : {}),
    ...(query.search ? buildLiteralSearchFilter(Product.schema, ["name", "summary"], query.search) : {}),
  };
  const [items, total] = await Promise.all([
    Product.find(filter).select("name slug summary categories lifecycleStatus pricing media featured sortOrder publishedAt").populate("categories", "name slug").sort(query.sort).skip(query.skip).limit(query.limit).lean(),
    Product.countDocuments(filter),
  ]);
  return { items, page: query.page, limit: query.limit, total };
}

export async function getPublishedProduct(slug: string) {
  await connection();
  await connectToDatabase();
  return Product.findOne({ slug, publicationStatus: "published" })
    .select("name slug summary description categories lifecycleStatus features technologies media pricing productUrl featured publishedAt seo")
    .populate("categories", "name slug")
    .lean();
}

export async function listPublishedProjects(input: Record<string, unknown> = {}) {
  await connection();
  await connectToDatabase();
  const query = collectionQuery(input, ["title", "publishedAt"]);
  const categorySlug = stringFilter(input, "category");
  const category = categorySlug ? await ProjectCategory.findOne({ slug: categorySlug, status: "active" }).select("_id").lean() : null;
  const filter = {
    status: "published",
    ...(categorySlug ? { categories: category?._id ?? mongoose.trusted({ $in: [] }) } : {}),
    ...(query.search ? buildLiteralSearchFilter(PortfolioProject.schema, ["title", "summary"], query.search) : {}),
  };
  const [items, total] = await Promise.all([
    PortfolioProject.find(filter).select("title slug summary clientName clientNameApproved categories screenshots technologies projectUrl featured isSample publishedAt").populate("categories", "name slug").sort(query.sort).skip(query.skip).limit(query.limit).lean(),
    PortfolioProject.countDocuments(filter),
  ]);
  return { items, page: query.page, limit: query.limit, total };
}

export async function getPublishedProject(slug: string) {
  await connection();
  await connectToDatabase();
  return PortfolioProject.findOne({ slug, status: "published" })
    .select("title slug summary challenge solution results clientName clientNameApproved categories screenshots technologies projectUrl featured isSample publishedAt seo")
    .populate("categories", "name slug")
    .lean();
}

export async function listPublishedPosts(input: Record<string, unknown> = {}) {
  await connection();
  await connectToDatabase();
  const query = collectionQuery(input, ["publishedAt", "title"]);
  const categorySlug = stringFilter(input, "category");
  const category = categorySlug ? await BlogCategory.findOne({ slug: categorySlug, status: "active" }).select("_id").lean() : null;
  const now = new Date();
  const filter = {
    $or: [
      { status: "published", publishedAt: mongoose.trusted({ $lte: now }) },
      { status: "scheduled", scheduledAt: mongoose.trusted({ $lte: now }) },
    ],
    ...(categorySlug ? { category: category?._id ?? mongoose.trusted({ $in: [] }) } : {}),
    ...(query.search ? buildLiteralSearchFilter(BlogPost.schema, ["title", "excerpt"], query.search) : {}),
  };
  const [items, total] = await Promise.all([
    BlogPost.find(filter).select("title slug excerpt category author featuredImage publishedAt").populate("category", "name slug").populate("author", "name").sort(query.sort).skip(query.skip).limit(query.limit).lean(),
    BlogPost.countDocuments(filter),
  ]);
  return { items, page: query.page, limit: query.limit, total };
}

export async function getPublishedPost(slug: string) {
  await connection();
  await connectToDatabase();
  const now = new Date();
  return BlogPost.findOne({
    slug,
    $or: [
      { status: "published", publishedAt: mongoose.trusted({ $lte: now }) },
      { status: "scheduled", scheduledAt: mongoose.trusted({ $lte: now }) },
    ],
  })
    .select("title slug excerpt content contentFormat category tags author featuredImage publishedAt scheduledAt seo")
    .populate("category", "name slug")
    .populate("tags", "name slug")
    .populate("author", "name")
    .lean();
}

export async function listOpenCareers() {
  await connection();
  await connectToDatabase();
  return Career.find({
    status: "open",
    $or: [
      { closesAt: mongoose.trusted({ $exists: false }) },
      { closesAt: null },
      { closesAt: mongoose.trusted({ $gt: new Date() }) },
    ],
  }).select("title slug summary location employmentType closesAt").sort({ createdAt: -1 }).lean();
}

export async function getOpenCareer(slug: string) {
  await connection();
  await connectToDatabase();
  return Career.findOne({
    slug,
    status: "open",
    $or: [
      { closesAt: mongoose.trusted({ $exists: false }) },
      { closesAt: null },
      { closesAt: mongoose.trusted({ $gt: new Date() }) },
    ],
  }).select("title slug summary description location employmentType closesAt").lean();
}

export async function listApprovedTestimonials() {
  await connection();
  await connectToDatabase();
  return Testimonial.find({ status: "approved", publicationApproved: true })
    .select("quote authorName authorRole companyName portrait sortOrder")
    .sort({ sortOrder: 1, _id: 1 })
    .limit(12)
    .lean();
}

export async function listPublishedFaqs() {
  await connection();
  await connectToDatabase();
  return FAQ.find({ status: "published" }).select("question answer category sortOrder").sort({ sortOrder: 1, _id: 1 }).limit(100).lean();
}

export async function listActiveServiceCategories(): Promise<Array<{ id: string; name: string; slug: string }>> {
  await connection();
  await connectToDatabase();
  const items = await ServiceCategory.find({ status: "active" }).select("name slug sortOrder").sort({ sortOrder: 1, name: 1 }).lean();
  return items.map((item) => ({ id: String(item._id), name: String(item.name), slug: String(item.slug) }));
}

export async function listActiveProductCategories(): Promise<Array<{ id: string; name: string; slug: string }>> {
  await connection();
  await connectToDatabase();
  const items = await ProductCategory.find({ status: "active" }).select("name slug sortOrder").sort({ sortOrder: 1, name: 1 }).lean();
  return items.map((item) => ({ id: String(item._id), name: String(item.name), slug: String(item.slug) }));
}

export async function listActiveProjectCategories(): Promise<Array<{ id: string; name: string; slug: string }>> {
  await connection();
  await connectToDatabase();
  const items = await ProjectCategory.find({ status: "active" }).select("name slug sortOrder").sort({ sortOrder: 1, name: 1 }).lean();
  return items.map((item) => ({ id: String(item._id), name: String(item.name), slug: String(item.slug) }));
}

export async function listActiveBlogCategories(): Promise<Array<{ id: string; name: string; slug: string }>> {
  await connection();
  await connectToDatabase();
  const items = await BlogCategory.find({ status: "active" }).select("name slug sortOrder").sort({ sortOrder: 1, name: 1 }).lean();
  return items.map((item) => ({ id: String(item._id), name: String(item.name), slug: String(item.slug) }));
}
