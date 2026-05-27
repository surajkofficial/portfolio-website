import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleFooter } from "@/components/article/ArticleFooter";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { getAllArticles, getArticleBySlug, getArticleKeywords, getRelatedArticles } from "@/lib/articles";
import { articleSeoDescription, articleSeoTitle, breadcrumbJsonLd, canonicalUrl, languageAlternates, seoDefaults } from "@/lib/seo";
import site from "@/data/site.json";

export { generateStaticParams } from "./generateStaticParams";

type PageProps = {
  params: { slug: string };
};

export function generateMetadata({ params }: PageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  return {
    title: { absolute: articleSeoTitle(article) },
    description: articleSeoDescription(article),
    keywords: getArticleKeywords(article),
    alternates: {
      canonical: canonicalUrl(`/growth-logs/${article.slug}`),
      languages: languageAlternates(`/growth-logs/${article.slug}`)
    },
    openGraph: {
      type: "article",
      title: articleSeoTitle(article),
      description: articleSeoDescription(article),
      url: canonicalUrl(`/growth-logs/${article.slug}`),
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: [site.name],
      section: article.category,
      tags: getArticleKeywords(article),
      images: [{ url: seoDefaults.defaultImage, width: 1200, height: 630, alt: article.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: articleSeoTitle(article),
      description: articleSeoDescription(article),
      images: [seoDefaults.defaultImage]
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
    "@type": "BlogPosting",
    "@id": `${canonicalUrl(`/growth-logs/${article.slug}`)}#blogposting`,
    headline: article.title,
    description: articleSeoDescription(article),
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    author: { "@id": seoDefaults.authorId },
    publisher: { "@id": seoDefaults.organizationId },
    keywords: getArticleKeywords(article).join(", "),
    articleSection: article.category,
    image: seoDefaults.defaultImage,
    mainEntityOfPage: canonicalUrl(`/growth-logs/${article.slug}`),
    url: canonicalUrl(`/growth-logs/${article.slug}`),
    inLanguage: "en-IN"
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Growth Logs", path: "/growth-logs" },
    { name: article.title, path: `/growth-logs/${article.slug}` }
  ]);

  return (
    <>
      <ArticleHeader article={article} />
      <ArticleBody article={article} related={related} />
      <ArticleFooter article={article} articles={articles} related={related} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
