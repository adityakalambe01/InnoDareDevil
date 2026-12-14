import type { MetadataRoute } from "next";
import { getServerEnvironment } from "@/lib/env";

const STATIC_ROUTES = [
  "",
  "/services",
  "/products",
  "/indichat-organization",
  "/work",
  "/about",
  "/insights",
  "/contact",
  "/portfolio",
  "/industries",
  "/blog",
  "/careers",
  "/faq",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getServerEnvironment().appUrl.toString().replace(/\/$/, "");
  const lastModified = new Date("2026-12-14");

  return STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/indichat-organization" ? 0.9 : 0.8,
  }));
}
