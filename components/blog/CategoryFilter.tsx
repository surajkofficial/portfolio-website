"use client";

import { useMemo, useState } from "react";
import { ArticleGrid } from "@/components/blog/ArticleGrid";
import { getCategories, type Article } from "@/lib/articles";

export function CategoryFilter({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState("All");
  const categories = useMemo(() => getCategories(articles), [articles]);
  const filtered = useMemo(
    () => (active === "All" ? articles : articles.filter((article) => article.category === active)),
    [active, articles]
  );

  return (
    <>
      <div className="sticky top-[74px] z-30 border-y border-border bg-bg/90 backdrop-blur-md">
        <div className="site-container hide-scrollbar flex gap-2 overflow-x-auto py-3.5">
          {categories.map((category) => {
            const count =
              category === "All"
                ? articles.length
                : articles.filter((article) => article.category === category).length;
            const selected = active === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(category)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  selected
                    ? "bg-[#111110] text-[#f9f8f3] shadow-soft"
                    : "border border-border bg-white text-secondary hover:border-primary hover:text-primary"
                }`}
              >
                {category} <span className="ml-1 opacity-70 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>
      <ArticleGrid articles={filtered} />
    </>
  );
}
