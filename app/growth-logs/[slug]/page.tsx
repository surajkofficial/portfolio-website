import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleFooter } from "@/components/article/ArticleFooter";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { getAllArticles, getArticleBySlug, getRelatedArticles } from "@/lib/articles";
import site from "@/data/site.json";

export { generateStaticParams } from "./generateStaticParams";

type PageProps = {
  params: { slug: string };
};

export function generateMetadata({ params }: PageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/growth-logs/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `${site.url}/growth-logs/${article.slug}`,
      publishedTime: article.date,
      authors: [site.name],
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
    author: { "@type": "Person", name: site.name },
    image: `${site.url}/assets/surajjkofficial-png.png`,
    mainEntityOfPage: `${site.url}/growth-logs/${article.slug}`
  };

  return (
    <>
      <ArticleHeader article={article} />
      <ArticleBody article={article} related={related} />
      <ArticleFooter article={article} articles={articles} related={related} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
