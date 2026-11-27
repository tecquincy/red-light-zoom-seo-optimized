import type { MetadataRoute } from "next";
import { productionSiteUrl } from "../lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/login", "/search"] }],
    ...(productionSiteUrl ? { sitemap: `${productionSiteUrl}/sitemap.xml`, host: productionSiteUrl } : {}),
  };
}
