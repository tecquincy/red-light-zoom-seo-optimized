import type { Metadata } from "next";
import { productionSiteUrl } from "../lib/seo";
import "./globals.css";

const defaultTitle = "Red-light Zoom | Business and school records, more clearly";
const defaultDescription = "Explore Red-light Zoom, a planned management platform for organizing business sales, expenses, inventory and school administration records.";

export const metadata: Metadata = {
  ...(productionSiteUrl ? { metadataBase: new URL(productionSiteUrl), alternates: { canonical: "/" } } : {}),
  title: { default: defaultTitle, template: "%s | Red-light Zoom" },
  description: defaultDescription,
  applicationName: "Red-light Zoom",
  openGraph: {
    type: "website",
    siteName: "Red-light Zoom",
    title: defaultTitle,
    description: defaultDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const websiteSchema = productionSiteUrl ? {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Red-light Zoom",
    url: productionSiteUrl,
    inLanguage: "en",
  } : null;

  return (
    <html lang="en">
      <body>
        {websiteSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} /> : null}
        {children}
      </body>
    </html>
  );
}
