import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/growth-logs/${article.slug}`}
      className="card group flex h-full flex-col justify-between p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <CategoryChip article={article} />
          <span className="font-serif text-sm italic text-muted" aria-hidden="true">
            {article.emoji}
          </span>
        </div>
        <h3 className="mt-5 line-clamp-2 font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-primary transition-colors group-hover:text-accent-hover">
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-secondary">{article.excerpt}</p>
      </div>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs font-medium text-muted tabular-nums">
        <span>{article.dateFormatted} · {article.readTime}</span>
        <ArrowUpRight size={15} aria-hidden="true" className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
