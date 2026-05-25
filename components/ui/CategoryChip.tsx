import type { Article } from "@/lib/articles";

const fallback: Record<string, { bg: string; color: string }> = {
  "AI Workflows": { bg: "#e8f0fe", color: "#1a73e8" },
  "SEO Journey": { bg: "#e6f4ea", color: "#34a853" },
  "Build Logs": { bg: "#fce8e6", color: "#ea4335" },
  "LinkedIn & Branding": { bg: "#f3e8fd", color: "#9334e6" },
  "Career Notes": { bg: "#fef7e0", color: "#f29900" }
};

type CategoryChipProps = {
  article?: Article;
  category?: string;
  withEmoji?: boolean;
};

export function CategoryChip({ article, category, withEmoji = false }: CategoryChipProps) {
  const name = article?.category ?? category ?? "Growth";
  const colors = article ? { bg: article.categoryBg, color: article.categoryColor } : fallback[name] ?? fallback["AI Workflows"];

  return (
    <span
      className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.1em]"
      style={{ backgroundColor: colors.bg, color: colors.color }}
    >
      {withEmoji && article?.emoji ? <span aria-hidden="true">{article.emoji}</span> : null}
      {name}
    </span>
  );
}
