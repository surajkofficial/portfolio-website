import { ArticleCard } from "@/components/blog/ArticleCard";
import { Reveal } from "@/components/ui/Reveal";
import { type Article } from "@/lib/articles";

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <section className="site-container pb-20" aria-labelledby="all-entries">
      <h2 id="all-entries" className="heading-section text-3xl">All Entries — {articles.length} articles</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article, index) => (
          <Reveal key={article.slug} delay={index * 0.03}>
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
