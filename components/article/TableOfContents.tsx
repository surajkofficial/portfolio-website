import { slugify } from "@/lib/utils";

export function TableOfContents({ content }: { content: string }) {
  const headings = content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.replace(/^## /, ""));

  return (
    <div>
      <h2 className="font-jakarta text-sm font-extrabold uppercase tracking-[0.1em] text-muted">In this article</h2>
      <nav className="mt-4 grid gap-2">
        {headings.map((heading) => (
          <a key={heading} href={`#${slugify(heading)}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-secondary hover:bg-bg-alt hover:text-blue">
            {heading}
          </a>
        ))}
      </nav>
    </div>
  );
}
