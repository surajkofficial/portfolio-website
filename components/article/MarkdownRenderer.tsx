import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Children, type ReactNode } from "react";
import type { Components } from "react-markdown";
import { slugify } from "@/lib/utils";

function decorateMetrics(text: string) {
  const parts = text.split(/((?:[+−-]?\d+(?:\.\d+)?%|\d+(?:\.\d+)?x|10x|4\.2x|2\.4x))/g);
  return parts.map((part, index) => /^(?:[+−-]?\d+(?:\.\d+)?%|\d+(?:\.\d+)?x|10x|4\.2x|2\.4x)$/.test(part)
    ? <span key={`${part}-${index}`} className="metric-badge">{part}</span>
    : part
  );
}

function textContent(children: ReactNode) {
  return Children.toArray(children)
    .map((child) => (typeof child === "string" || typeof child === "number" ? child : ""))
    .join("");
}

function decorateChildren(children: ReactNode) {
  return Children.toArray(children).map((child, index) => {
    if (typeof child === "string") return decorateMetrics(child);
    if (typeof child === "number") return child;
    return child;
  });
}

const components: Components = {
  h2({ children }) {
    const text = textContent(children);
    return <h2 id={slugify(text)}>{children}</h2>;
  },
  p({ children }) {
    const text = textContent(children);
    const callout = [
      ["💡", "border-accent bg-accent-soft"],
      ["⚠️", "border-yellow bg-yellow-soft"],
      ["✅", "border-green bg-green-soft"],
      ["📌", "border-border-strong bg-bg-alt"]
    ].find(([prefix]) => text.startsWith(prefix));

    if (text.trim() === "· · ·") {
      return <div className="my-10 text-center text-2xl tracking-[0.4em] text-muted">· · ·</div>;
    }

    if (callout) {
      return <div className={`my-8 rounded-xl border-l-4 p-5 font-semibold text-primary ${callout[1]}`}>{decorateChildren(children)}</div>;
    }

    return <p>{decorateChildren(children)}</p>;
  },
  img({ src, alt }) {
    // Markdown images are author-controlled article assets and load lazily below the header.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src ?? ""} alt={alt ?? ""} loading="lazy" decoding="async" />;
  }
};

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose-article">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
