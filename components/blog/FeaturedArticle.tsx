import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { Reveal } from "@/components/ui/Reveal";
import { type Article } from "@/lib/articles";

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section className="site-container py-14" aria-labelledby="featured-title">
      <Reveal className="card grid overflow-hidden lg:grid-cols-[1.15fr_0.85fr]">
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap gap-3">
            <CategoryChip article={article} withEmoji />
            <span className="inline-flex items-center gap-1 rounded-full bg-bg-alt px-3 py-1 text-xs font-extrabold uppercase tracking-[0.1em] text-secondary"><Star size={13} /> Featured</span>
          </div>
          <h2 id="featured-title" className="mt-6 font-jakarta text-3xl font-extrabold leading-tight md:text-4xl">{article.title}</h2>
          <p className="mt-4 text-lg text-secondary">{article.excerpt}</p>
          <p className="mt-5 text-sm font-bold text-muted">{article.dateFormatted} · {article.readTime}</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-blue text-sm font-black text-white">SC</span>
            <span className="font-bold">Suraj Kumar Chandravanshi</span>
          </div>
          <Link href={`/growth-logs/${article.slug}`} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue px-6 py-3 font-bold text-white">Read Article <ArrowRight size={16} /></Link>
        </div>
        <div className="grid min-h-[320px] place-items-center bg-gradient-to-br from-[#e8f0fe] via-white to-[#e6f4ea] p-10">
          <div className="text-center">
            <div className="text-8xl" aria-hidden="true">{article.emoji}</div>
            <div className="mt-8 rounded-2xl bg-white/80 p-5 font-bold shadow-sm">{article.readTime} · 5 sections · AI + SEO</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
