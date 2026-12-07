import type { MetadataRoute } from "next";

const SITE_URL = "https://taslimul.com";

/** /sitemap.xml: tells search engines which pages exist. The site is one page for now. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
