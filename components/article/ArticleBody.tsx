import { MarkdownRenderer } from "@/components/article/MarkdownRenderer";
import { RelatedArticles } from "@/components/article/RelatedArticles";
import { TableOfContents } from "@/components/article/TableOfContents";
import { type Article } from "@/lib/articles";

export function ArticleBody({ article, related }: { article: Article; related: Article[] }) {
  return (
    <div className="site-container grid gap-10 pb-16 lg:grid-cols-[minmax(0,0.68fr)_minmax(260px,0.28fr)] lg:gap-[4%]">
      <article>
        <MarkdownRenderer content={article.content} />
      </article>
      <aside className="grid h-fit gap-8 rounded-2xl border border-border bg-white p-5 shadow-sm lg:sticky lg:top-24">
        <TableOfContents content={article.content} />
        <div className="h-px bg-border" />
        <RelatedArticles articles={related} />
        <div className="h-px bg-border" />
        <div>
          <h2 className="font-jakarta text-lg font-extrabold">Enjoyed this? Get the next one.</h2>
          <form className="mt-4 grid gap-2">
            <label className="sr-only" htmlFor="article-email">Email address</label>
            <input id="article-email" type="email" required placeholder="Email address" className="rounded-lg border border-border px-3 py-3" />
            <button type="submit" className="rounded-lg bg-blue px-4 py-3 font-bold text-white">Subscribe</button>
          </form>
        </div>
      </aside>
    </div>
  );
}
