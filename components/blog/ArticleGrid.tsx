import { ArticleCard } from "@/components/blog/ArticleCard";
import { Reveal } from "@/components/ui/Reveal";
import { type Article } from "@/lib/articles";

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <section className="site-container py-14 md:py-16" aria-labelledby="all-entries">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="all-entries" className="heading-section text-3xl text-primary sm:text-4xl">
          All entries
        </h2>
        <span className="font-mono text-xs uppercase tracking-[0.05em] text-muted tabular-nums">
          {articles.length} {articles.length === 1 ? "article" : "articles"}
        </span>
      </div>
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
