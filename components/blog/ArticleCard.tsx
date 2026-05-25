import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/growth-logs/${article.slug}`} className="card group block h-full border-l-4 border-l-transparent p-6 hover:border-l-blue">
      <CategoryChip article={article} />
      <div className="mt-8 text-4xl" aria-hidden="true">{article.emoji}</div>
      <h3 className="mt-5 line-clamp-2 font-jakarta text-xl font-extrabold leading-tight group-hover:text-blue">{article.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-7 text-secondary">{article.excerpt}</p>
      <div className="mt-6 flex items-center justify-between gap-3 text-sm font-semibold text-muted">
        <span>{article.dateFormatted} · {article.readTime}</span>
        <ArrowRight size={16} className="text-blue" />
      </div>
    </Link>
  );
}
