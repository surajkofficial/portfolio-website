import { slugify } from "@/lib/utils";

export function TableOfContents({ content }: { content: string }) {
  const headings = content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace(/^## /, ""));

  return (
    <div className="table-of-contents">
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted">
        In this article
      </h2>
      <nav className="mt-4 grid gap-1" aria-label="Table of contents">
        {headings.map((heading, idx) => (
          <a
            key={heading}
            href={`#${slugify(heading)}`}
            className="group flex items-baseline gap-2.5 rounded-xl px-2.5 py-2 text-sm text-secondary transition-colors hover:bg-bg-alt hover:text-primary"
          >
            <span className="font-mono text-[10px] text-muted tabular-nums group-hover:text-accent">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="leading-snug">{heading}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
