import { MarkdownRenderer } from "@/components/article/MarkdownRenderer";
import { RelatedArticles } from "@/components/article/RelatedArticles";
import { TableOfContents } from "@/components/article/TableOfContents";
import { NewsletterForm } from "@/components/blog/NewsletterForm";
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
          <NewsletterForm inputId="article-email" buttonLabel="Subscribe" compact />
        </div>
      </aside>
    </div>
  );
}
