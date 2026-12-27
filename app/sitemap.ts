import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { canonicalUrl } from "@/lib/seo";
import { servicePages } from "@/lib/services";

const LAST_SITE_UPDATE = new Date("2026-12-27");
const LAST_SERVICES_UPDATE = new Date("2026-12-27");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/"),
      lastModified: LAST_SITE_UPDATE,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: canonicalUrl("/about"),
      lastModified: LAST_SITE_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: canonicalUrl("/growth-logs"),
      lastModified: LAST_SITE_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: canonicalUrl("/services"),
      lastModified: LAST_SERVICES_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9
    }
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicePages.map((service) => {
    const priority =
      service.slug === "seo-consultant-delhi"
        ? 0.9
        : ["google-ads-management-india", "meta-ads-facebook-instagram"].includes(service.slug)
          ? 0.8
          : 0.7;
    return {
      url: canonicalUrl(`/services/${service.slug}`),
      lastModified: LAST_SERVICES_UPDATE,
      changeFrequency: "monthly",
      priority
    };
  });

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: canonicalUrl(`/growth-logs/${article.slug}`),
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: "monthly",
    priority: article.featured ? 0.8 : 0.6
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
