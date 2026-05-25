import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { type Article } from "@/lib/articles";

export function ArticleFooter({ article, articles, related }: { article: Article; articles: Article[]; related: Article[] }) {
  const index = articles.findIndex((item) => item.slug === article.slug);
  const prev = articles[index + 1] ?? articles[0];
  const next = articles[index - 1] ?? articles[articles.length - 1];

  return (
    <footer className="site-container border-t border-border py-14">
      <div className="card flex flex-col gap-5 p-6 md:flex-row md:items-center">
        <Image src="/assets/surajjkofficial-png.png" alt="Suraj Kumar Chandravanshi" width={96} height={96} className="h-20 w-20 rounded-full object-cover object-[center_18%]" />
        <div>
          <h2 className="font-jakarta text-xl font-extrabold">Written by Suraj Kumar Chandravanshi</h2>
          <p className="mt-2 text-secondary">Delhi-based SEO and Digital Marketing Specialist building organic, paid, and content systems for measurable growth.</p>
          <a href="https://www.linkedin.com/in/surajkofficial" className="mt-3 inline-block font-bold text-blue">Connect on LinkedIn</a>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Link href={`/growth-logs/${prev.slug}`} className="card flex items-center gap-3 p-5 font-bold"><ArrowLeft size={16} /> {prev.title}</Link>
        <Link href={`/growth-logs/${next.slug}`} className="card flex items-center justify-end gap-3 p-5 text-right font-bold">{next.title} <ArrowRight size={16} /></Link>
      </div>
      <h2 className="heading-section mt-12 text-3xl">More from Growth Logs</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {related.map((item) => <ArticleCard key={item.slug} article={item} />)}
      </div>
    </footer>
  );
}
