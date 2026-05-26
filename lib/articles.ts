import articlesJson from "@/data/articles.json";

export type Article = {
  slug: string;
  title: string;
  category: string;
  categoryColor: string;
  categoryBg: string;
  emoji: string;
  date: string;
  dateFormatted: string;
  updated?: string;
  readTime: string;
  featured: boolean;
  excerpt: string;
  keywords?: string[];
  content: string;
};

const articles = articlesJson as Article[];

export function getAllArticles() {
  return [...articles].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export function getFeaturedArticle() {
  return getAllArticles().find((article) => article.featured) ?? getAllArticles()[0];
}

export function getArticleBySlug(slug: string) {
  return getAllArticles().find((article) => article.slug === slug);
}

export function getArticleUrl(article: Article) {
  return `/growth-logs/${article.slug}`;
}

export function getArticleKeywords(article: Article) {
  return article.keywords ?? [
    article.category,
    "SEO",
    "digital marketing",
    "content systems",
    "AI workflows",
    "Suraj Kumar Chandravanshi"
  ];
}

export function getArticleSeoTitle(article: Article) {
  const title = article.title
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^The\s+/i, "")
    .replace(/\s+Nobody Talks About$/i, "")
    .replace(/\s+That Actually Save Me Time as a Digital Marketer$/i, "")
    .replace(/\s+Before Every Campaign$/i, "");

  return title.length <= 58 ? title : `${title.slice(0, 55).trim()}...`;
}

export function getRelatedArticles(article: Article, limit = 3) {
  return getAllArticles()
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      if (a.category === article.category && b.category !== article.category) return -1;
      if (a.category !== article.category && b.category === article.category) return 1;
      return Date.parse(b.date) - Date.parse(a.date);
    })
    .slice(0, limit);
}

export function getCategories() {
  return ["All", ...Array.from(new Set(getAllArticles().map((article) => article.category)))];
}
