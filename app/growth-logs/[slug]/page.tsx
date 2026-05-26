import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleFooter } from "@/components/article/ArticleFooter";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { getAllArticles, getArticleBySlug, getArticleKeywords, getArticleSeoTitle, getRelatedArticles } from "@/lib/articles";
import { languageAlternates } from "@/lib/seo";
import site from "@/data/site.json";

export { generateStaticParams } from "./generateStaticParams";

type PageProps = {
  params: { slug: string };
};

export function generateMetadata({ params }: PageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  return {
    title: { absolute: getArticleSeoTitle(article) },
    description: article.excerpt,
    keywords: getArticleKeywords(article),
    alternates: {
      canonical: `/growth-logs/${article.slug}`,
      languages: languageAlternates(`/growth-logs/${article.slug}`)
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `${site.url}/growth-logs/${article.slug}`,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: [site.name],
      section: article.category,
      tags: getArticleKeywords(article),
      images: [{ url: "/assets/surajjkofficial-png.png", width: 1200, height: 630, alt: article.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: ["/assets/surajjkofficial-png.png"]
    }
  };
}

export default function ArticlePage({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const articles = getAllArticles();
  const related = getRelatedArticles(article);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    author: { "@id": `${site.url}/about#person` },
    publisher: { "@id": `${site.url}/about#person` },
    keywords: getArticleKeywords(article).join(", "),
    articleSection: article.category,
    image: `${site.url}/assets/surajjkofficial-png.png`,
    mainEntityOfPage: `${site.url}/growth-logs/${article.slug}`,
    inLanguage: "en-IN"
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Growth Logs", item: `${site.url}/growth-logs` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${site.url}/growth-logs/${article.slug}` }
    ]
  };

  return (
    <>
      <ArticleHeader article={article} />
      <ArticleBody article={article} related={related} />
      <ArticleFooter article={article} articles={articles} related={related} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </>
  );
}
