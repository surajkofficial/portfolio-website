import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { type Article } from "@/lib/articles";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  return (
    <div>
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted">
        Related reading
      </h2>
      <div className="mt-4 grid gap-3">
        {articles.slice(0, 2).map((article) => (
          <Link
            key={article.slug}
            href={`/growth-logs/${article.slug}`}
            className="group rounded-2xl border border-border bg-bg p-4 transition-colors hover:border-border-strong hover:bg-white"
          >
            <CategoryChip article={article} />
            <h3 className="mt-3 line-clamp-2 font-serif text-lg font-normal leading-snug text-primary transition-colors group-hover:text-accent-hover">
              {article.title}
            </h3>
            <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-muted tabular-nums">
              {article.readTime} <ArrowUpRight size={12} aria-hidden="true" className="text-accent" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
