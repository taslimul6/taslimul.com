import type { MetadataRoute } from "next";

/** /robots.txt: allow all crawlers and point them to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://taslimul.com/sitemap.xml",
    host: "https://taslimul.com",
  };
}
