import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import site from "@/data/site.json";
import { type Article } from "@/lib/articles";

export function ArticleFooter({ article, articles }: { article: Article; articles: Article[] }) {
  const index = articles.findIndex((item) => item.slug === article.slug);
  const prev = articles[index + 1] ?? articles[0];
  const next = articles[index - 1] ?? articles[articles.length - 1];

  return (
    <footer className="site-container border-t border-border py-14">
      <div className="card-subtle flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
        <Image
          src="/assets/surajjkofficial-png.png"
          alt={site.name}
          width={96}
          height={96}
          className="h-20 w-20 shrink-0 rounded-full border border-border object-cover object-[center_18%]"
        />
        <div>
          <h2 className="font-serif text-2xl font-medium text-primary">Written by {site.name}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary sm:text-base">
            Delhi-based SEO, paid media, and AI growth specialist building search systems, performance campaigns, and high-retention AI video content.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent-hover hover:text-primary">
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent-hover hover:text-primary">
              YouTube <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Link href={`/growth-logs/${prev.slug}`} className="card flex items-center gap-3 p-5 text-sm font-semibold text-primary">
          <ArrowLeft size={16} aria-hidden="true" className="shrink-0 text-accent" />
          <span className="line-clamp-2">{prev.title}</span>
        </Link>
        <Link href={`/growth-logs/${next.slug}`} className="card flex items-center justify-end gap-3 p-5 text-right text-sm font-semibold text-primary">
          <span className="line-clamp-2">{next.title}</span>
          <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-accent" />
        </Link>
      </div>
    </footer>
  );
}
