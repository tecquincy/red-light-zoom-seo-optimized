import type { Metadata } from "next";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
let siteUrl: URL | null = null;
if (rawSiteUrl) {
  try {
    const parsed = new URL(rawSiteUrl);
    if (parsed.protocol === "https:" || parsed.hostname === "localhost") siteUrl = parsed;
  } catch {
    siteUrl = null;
  }
}

export const productionSiteUrl = siteUrl ? siteUrl.toString().replace(/\/$/, "") : null;

export function pageMetadata(title: string, description: string, path: string, noindex = false): Metadata {
  return {
    title,
    description,
    ...(productionSiteUrl ? { alternates: { canonical: path === "/" ? "/" : path } } : {}),
    openGraph: {
      type: "website",
      siteName: "Red-light Zoom",
      title,
      description,
      ...(productionSiteUrl ? { url: `${productionSiteUrl}${path}` } : {}),
    },
    twitter: { card: "summary", title, description },
    ...(noindex ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
  };
}
