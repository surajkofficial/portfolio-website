import type { MetadataRoute } from "next";
import site from "@/data/site.json";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["Googlebot", "Bingbot", "GPTBot", "PerplexityBot", "ClaudeBot"],
        allow: "/",
        disallow: ["/api/", "/_next/", "/assets/Suraj_Kumar_Chandravanshi_CV.pdf"]
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/assets/Suraj_Kumar_Chandravanshi_CV.pdf"]
      }
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url
  };
}
