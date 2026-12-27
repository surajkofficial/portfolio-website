import type { Article } from "@/lib/articles";

const palette: Record<string, { bg: string; color: string }> = {
  "AI Workflows": { bg: "#f6ebe5", color: "#a84e30" },
  "SEO Journey": { bg: "#e8f0ec", color: "#2e5e4e" },
  "SEO Case Studies": { bg: "#e8f0ec", color: "#2e5e4e" },
  "Build Logs": { bg: "#f7eae7", color: "#a23b2a" },
  "LinkedIn & Branding": { bg: "#efebf1", color: "#5b4663" },
  "Career Notes": { bg: "#f8f1e1", color: "#8c5f12" }
};

type CategoryChipProps = {
  article?: Article;
  category?: string;
  withEmoji?: boolean;
};

export function CategoryChip({ article, category, withEmoji = false }: CategoryChipProps) {
  const name = article?.category ?? category ?? "Growth";
  const colors = palette[name] ?? { bg: "#f2efe9", color: "#57534e" };

  return (
    <span
      className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
      style={{ backgroundColor: colors.bg, color: colors.color }}
    >
      {withEmoji && article?.emoji ? <span aria-hidden="true">{article.emoji}</span> : null}
      {name}
    </span>
  );
}
