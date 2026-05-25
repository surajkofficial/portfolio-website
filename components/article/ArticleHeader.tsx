import Link from "next/link";
import { ArrowLeft, Copy, Linkedin, Twitter } from "lucide-react";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { type Article } from "@/lib/articles";

export function ArticleHeader({ article }: { article: Article }) {
  return (
    <header className="site-container py-16">
      <Link href="/growth-logs" className="inline-flex items-center gap-2 font-bold text-blue"><ArrowLeft size={16} /> Back to Growth Logs</Link>
      <div className="mt-8">
        <CategoryChip article={article} withEmoji />
        <h1 className="heading-display mt-5 max-w-4xl text-4xl md:text-5xl">{article.title}</h1>
        <p className="mt-5 max-w-3xl text-lg italic leading-8 text-secondary">{article.excerpt}</p>
      </div>
      <div className="mt-8 flex flex-col gap-5 border-b border-border pb-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-blue font-black text-white">SC</span>
          <span>
            <strong className="block">Suraj Kumar Chandravanshi</strong>
            <span className="text-sm text-secondary">Digital Marketing Specialist · {article.dateFormatted} · {article.readTime}</span>
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ["Share on X", Twitter],
            ["Share on LinkedIn", Linkedin],
            ["Copy Link", Copy]
          ].map(([label, Icon]) => (
            <button key={label as string} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-secondary hover:border-blue hover:text-blue" type="button">
              <Icon size={15} /> {label as string}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
