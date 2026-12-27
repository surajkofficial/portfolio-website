import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { Reveal } from "@/components/ui/Reveal";
import { type Article } from "@/lib/articles";

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section className="site-container py-12 md:py-14" aria-labelledby="featured-title">
      <Reveal className="card grid overflow-hidden lg:grid-cols-[1.18fr_0.82fr]">
        <div className="p-6 sm:p-8 md:p-11">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryChip article={article} />
            <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted">
              Featured essay
            </span>
          </div>
          <h2 id="featured-title" className="mt-5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-primary sm:text-4xl">
            {article.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-secondary">{article.excerpt}</p>
          <p className="mt-5 font-mono text-xs text-muted tabular-nums">
            {article.dateFormatted} · {article.readTime}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span
              className="grid h-9 w-9 place-items-center rounded-full bg-[#111110] font-serif text-sm italic text-[#f9f8f3]"
              aria-hidden="true"
            >
              S
            </span>
            <span className="text-sm font-semibold text-primary">Suraj Kumar Chandravanshi</span>
          </div>
          <Link
            href={`/growth-logs/${article.slug}`}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#111110] px-6 py-2.5 text-sm font-semibold text-[#f9f8f3] transition-colors hover:bg-accent"
          >
            Read essay <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="flex min-h-[240px] flex-col justify-between border-t border-border bg-[#111110] p-8 text-[#f9f8f3] lg:border-l lg:border-t-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#f2a082]">
            {article.category}
          </span>
          <div className="my-6">
            <div className="font-serif text-6xl font-normal italic leading-none text-[#f9f8f3]/90 sm:text-7xl" aria-hidden="true">
              {article.emoji}
            </div>
            <p className="mt-4 text-sm leading-6 text-[#f9f8f3]/70">
              Deep-dive case notes, technical checklist, and AI search strategy.
            </p>
          </div>
          <div className="inline-flex w-fit rounded-full border border-[#f9f8f3]/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#f9f8f3]/80 tabular-nums">
            {article.readTime} · {article.dateFormatted}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
