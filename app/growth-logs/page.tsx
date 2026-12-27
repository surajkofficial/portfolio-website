import type { Metadata } from "next";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { NewsletterCTA } from "@/components/blog/NewsletterCTA";
import { getAllArticles, getFeaturedArticle } from "@/lib/articles";
import { canonicalUrl, pageSeo, seoDefaults } from "@/lib/seo";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: { absolute: pageSeo.growthLogs.title },
  description: pageSeo.growthLogs.description,
  alternates: {
    canonical: canonicalUrl(pageSeo.growthLogs.path)
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(pageSeo.growthLogs.path),
    title: pageSeo.growthLogs.title,
    description: pageSeo.growthLogs.description,
    images: [{ url: seoDefaults.defaultImage, width: 1200, height: 630, alt: "Growth Logs by Suraj Kumar Chandravanshi" }]
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.growthLogs.title,
    description: pageSeo.growthLogs.description,
    images: [seoDefaults.defaultImage]
  }
};

export default function GrowthLogsPage() {
  const articles = getAllArticles();
  const featured = getFeaturedArticle();
  const remaining = articles.filter((article) => article.slug !== featured.slug);
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.url}/growth-logs#blog`,
    name: "Growth Logs",
    description: "SEO, AI workflow, digital marketing, career, and build notes by Suraj Kumar Chandravanshi.",
    url: `${site.url}/growth-logs`,
    author: { "@id": `${site.url}/about#person` },
    publisher: { "@id": `${site.url}/about#person` },
    inLanguage: "en-IN",
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      url: `${site.url}/growth-logs/${article.slug}`,
      datePublished: article.date,
      dateModified: article.updated ?? article.date,
      description: article.excerpt
    }))
  };
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${site.url}/growth-logs#collection`,
    name: "Growth Logs",
    description: pageSeo.growthLogs.description,
    url: canonicalUrl("/growth-logs"),
    mainEntity: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      url: canonicalUrl(`/growth-logs/${article.slug}`),
      datePublished: article.date,
      dateModified: article.updated ?? article.date
    }))
  };

  return (
    <>
      <section className="border-b border-border bg-bg-alt/55 py-14 md:py-20" aria-labelledby="growth-title">
        <div className="site-container flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="label">Journal · Est. 2024</p>
            <h1 id="growth-title" className="heading-display mt-4 text-5xl sm:text-6xl md:text-7xl">
              Growth <span className="italic text-accent">Logs</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-secondary sm:text-lg">
              Field notes, SEO case studies, AI workflow systems, and lessons from building in public.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-border pt-6 lg:border-t-0 lg:pt-0">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">Published</dt>
              <dd className="mt-1 font-serif text-2xl text-primary tabular-nums sm:text-3xl">{articles.length} logs</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">Focus</dt>
              <dd className="mt-1 font-serif text-2xl text-primary sm:text-3xl">SEO · AI</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">Access</dt>
              <dd className="mt-1 font-serif text-2xl text-accent sm:text-3xl">Free</dd>
            </div>
          </dl>
        </div>
      </section>

      <FeaturedArticle article={featured} />
      <CategoryFilter articles={remaining} />
      <NewsletterCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
    </>
  );
}
