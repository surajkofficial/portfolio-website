import { getAllArticles } from "@/lib/articles";
import { canonicalUrl } from "@/lib/seo";
import { servicePages } from "@/lib/services";

export function getIndexablePaths() {
  return [
    "/",
    "/about",
    "/services",
    "/growth-logs",
    ...servicePages.map((service) => `/services/${service.slug}`),
    ...getAllArticles().map((article) => `/growth-logs/${article.slug}`)
  ];
}

export function getIndexableUrls() {
  return getIndexablePaths().map((path) => canonicalUrl(path));
}
