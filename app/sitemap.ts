import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { languageAlternates } from "@/lib/seo";
import { servicePages } from "@/lib/services";
import site from "@/data/site.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languageAlternates("/") }
    },
    {
      url: `${site.url}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: languageAlternates("/about") }
    },
    {
      url: `${site.url}/growth-logs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: languageAlternates("/growth-logs") }
    }
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicePages.map((service) => {
    const priority = service.slug === "seo-consultant-delhi" ? 0.9 : ["google-ads-management-india", "meta-ads-facebook-instagram"].includes(service.slug) ? 0.8 : 0.7;
    return {
      url: `${site.url}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority,
      alternates: { languages: languageAlternates(`/services/${service.slug}`) }
    };
  });

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${site.url}/growth-logs/${article.slug}`,
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: "monthly",
    priority: article.featured ? 0.8 : 0.6,
    alternates: { languages: languageAlternates(`/growth-logs/${article.slug}`) }
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
