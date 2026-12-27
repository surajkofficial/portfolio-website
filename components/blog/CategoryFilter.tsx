"use client";

import { useMemo, useState } from "react";
import { ArticleGrid } from "@/components/blog/ArticleGrid";
import { getCategories, type Article } from "@/lib/articles";

export function CategoryFilter({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState("All");
  const categories = getCategories();
  const filtered = useMemo(() => active === "All" ? articles : articles.filter((article) => article.category === active), [active, articles]);

  return (
    <>
      <div className="sticky top-16 z-30 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="site-container flex gap-2 overflow-x-auto py-3">
          {categories.map((category) => {
            const count = category === "All" ? articles.length : articles.filter((article) => article.category === category).length;
            const selected = active === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${selected ? "bg-[#141413] text-[#faf9f5]" : "border border-border bg-white text-secondary hover:border-primary hover:text-primary"}`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>
      <ArticleGrid articles={filtered} />
    </>
  );
}
