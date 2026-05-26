import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import site from "@/data/site.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${site.url}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${site.url}/growth-logs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9
    }
  ];

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${site.url}/growth-logs/${article.slug}`,
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: "monthly",
    priority: article.featured ? 0.85 : 0.7
  }));

  return [...staticRoutes, ...articleRoutes];
}
