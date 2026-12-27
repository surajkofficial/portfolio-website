import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ShareActions } from "@/components/article/ShareActions";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { type Article } from "@/lib/articles";

export function ArticleHeader({ article }: { article: Article }) {
  return (
    <header className="site-container py-12 md:py-16">
      <Link href="/growth-logs" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary">
        <ArrowLeft size={16} aria-hidden="true" /> Back to Growth Logs
      </Link>
      <div className="mt-8">
        <CategoryChip article={article} />
        <h1 className="heading-display mt-5 max-w-4xl text-3xl sm:text-4xl md:text-5xl">{article.title}</h1>
        <p className="mt-5 max-w-3xl font-serif text-lg italic leading-relaxed text-secondary sm:text-xl">{article.excerpt}</p>
      </div>
      <div className="mt-8 flex flex-col gap-5 border-b border-border pb-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#141413] font-serif text-base italic text-[#faf9f5]" aria-hidden="true">S</span>
          <span>
            <strong className="block text-sm font-semibold text-primary">Suraj Kumar Chandravanshi</strong>
            <span className="text-xs text-secondary tabular-nums">Digital Marketing Specialist · {article.dateFormatted} · {article.readTime}</span>
          </span>
        </div>
        <ShareActions article={article} />
      </div>
    </header>
  );
}
