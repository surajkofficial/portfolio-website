import { ArticleCard } from "@/components/blog/ArticleCard";
import { type Article } from "@/lib/articles";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  return (
    <div>
      <h2 className="font-jakarta text-sm font-extrabold uppercase tracking-[0.1em] text-muted">Related Articles</h2>
      <div className="mt-4 grid gap-4">
        {articles.slice(0, 2).map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </div>
  );
}
