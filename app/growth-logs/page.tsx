import type { Metadata } from "next";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { NewsletterCTA } from "@/components/blog/NewsletterCTA";
import { getAllArticles, getFeaturedArticle } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Growth Logs",
  description: "Growth Logs by Suraj Kumar Chandravanshi: notes, systems, experiments, and lessons from AI, SEO, digital marketing, and building publicly.",
  alternates: { canonical: "/growth-logs" }
};

export default function GrowthLogsPage() {
  const articles = getAllArticles();
  const featured = getFeaturedArticle();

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
    </>
  );
}
