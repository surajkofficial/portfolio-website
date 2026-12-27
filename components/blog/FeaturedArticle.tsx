import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { Reveal } from "@/components/ui/Reveal";
import { type Article } from "@/lib/articles";

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section className="site-container py-12 md:py-14" aria-labelledby="featured-title">
      <Reveal className="card grid overflow-hidden lg:grid-cols-[1.2fr_0.8fr]">
        <div className="p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryChip article={article} />
            <span className="text-xs font-medium text-muted">Featured essay</span>
          </div>
          <h2 id="featured-title" className="mt-5 font-serif text-3xl font-medium leading-tight tracking-[-0.02em] text-primary sm:text-4xl">
            {article.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-secondary">{article.excerpt}</p>
          <p className="mt-5 text-xs font-medium text-muted tabular-nums">
            {article.dateFormatted} · {article.readTime}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#141413] font-serif text-sm italic text-[#faf9f5]" aria-hidden="true">S</span>
            <span className="text-sm font-semibold text-primary">Suraj Kumar Chandravanshi</span>
          </div>
          <Link
            href={`/growth-logs/${article.slug}`}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-sm font-semibold text-[#faf9f5] transition-colors hover:bg-accent"
          >
            Read article <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid min-h-[240px] place-items-center border-t border-border bg-bg-alt p-8 lg:border-l lg:border-t-0">
          <div className="text-center">
            <div className="font-serif text-5xl font-medium italic text-accent sm:text-6xl" aria-hidden="true">
              {article.emoji}
            </div>
            <div className="mt-6 rounded-full border border-border bg-white px-5 py-2 text-xs font-semibold text-secondary shadow-soft">
              {article.readTime} · Case study &amp; notes
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
