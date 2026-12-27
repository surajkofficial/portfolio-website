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
      <aside className="card-subtle grid h-fit gap-7 p-6 lg:sticky lg:top-24">
        <TableOfContents content={article.content} />
        <div className="h-px bg-border" />
        <RelatedArticles articles={related} />
        <div className="h-px bg-border" />
        <div>
          <h2 className="font-serif text-lg font-medium text-primary">Enjoyed this? Get the next one.</h2>
          <form className="mt-4 grid gap-2.5">
            <label className="sr-only" htmlFor="article-email">Email address</label>
            <input
              id="article-email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              placeholder="you@company.com…"
              className="min-h-10 rounded-full border border-border bg-bg px-4 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-10 rounded-full bg-[#141413] px-4 text-sm font-semibold text-[#faf9f5] transition-colors hover:bg-accent"
            >
              Subscribe
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
