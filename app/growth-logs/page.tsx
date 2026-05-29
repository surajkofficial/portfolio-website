import type { Metadata } from "next";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { NewsletterCTA } from "@/components/blog/NewsletterCTA";
import { getAllArticles, getFeaturedArticle } from "@/lib/articles";
import { canonicalUrl, languageAlternates, pageSeo, seoDefaults } from "@/lib/seo";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: { absolute: pageSeo.growthLogs.title },
  description: pageSeo.growthLogs.description,
  alternates: {
    canonical: canonicalUrl(pageSeo.growthLogs.path),
    languages: languageAlternates("/growth-logs")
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
      <section className="site-container py-20" aria-labelledby="growth-title">
        <p className="label">Journal · Est. 2024 <span className="ml-2 rounded-full bg-[#e6f4ea] px-2 py-1 text-[10px] text-green">PEAK↑ GROWING</span></p>
        <h1 id="growth-title" className="heading-display mt-3 text-6xl md:text-7xl">Growth Logs</h1>
        <p className="mt-5 max-w-2xl text-lg text-secondary">Notes, systems, experiments, and lessons from my journey in AI, SEO, digital marketing, and building publicly.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {["12 Entries", "Weekly Updates", "Free Always"].map((item) => <div key={item} className="card p-4 text-center font-extrabold">{item}</div>)}
        </div>
      </section>
      <FeaturedArticle article={featured} />
      <CategoryFilter articles={articles.filter((article) => !article.featured)} />
      <NewsletterCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
    </>
  );
}
