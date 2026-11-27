import type { MetadataRoute } from "next";
import { productionSiteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!productionSiteUrl) return [];
  const routes = ["/", "/features", "/how-it-works", "/solutions", "/contact", "/booking"];
  return routes.map((route) => ({
    url: `${productionSiteUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/features" ? 0.8 : 0.6,
  }));
}
