import { getAllArticles } from "@/lib/articles";
import { canonicalUrl } from "@/lib/seo";

export function getIndexablePaths() {
  return [
    "/",
    "/about",
    "/growth-logs",
    ...getAllArticles().map((article) => `/growth-logs/${article.slug}`)
  ];
}

export function getIndexableUrls() {
  return getIndexablePaths().map((path) => canonicalUrl(path));
}
