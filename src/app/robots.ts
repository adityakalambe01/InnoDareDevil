import type { MetadataRoute } from "next";
import { getServerEnvironment } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getServerEnvironment().appUrl.toString().replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
