import type { MetadataRoute } from "next";
import site from "@/data/site.json";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["Googlebot", "Bingbot", "GPTBot", "PerplexityBot", "ClaudeBot"],
        allow: "/",
        disallow: ["/api/"]
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"]
      }
    ],
    sitemap: `${site.url}/sitemap.xml`
  };
}
