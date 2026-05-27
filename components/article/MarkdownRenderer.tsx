import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";
import { slugify } from "@/lib/utils";

function decorateMetrics(text: string) {
  const parts = text.split(/((?:[+−-]?\d+(?:\.\d+)?%|\d+(?:\.\d+)?x|10x|4\.2x|2\.4x))/g);
  return parts.map((part, index) => /^(?:[+−-]?\d+(?:\.\d+)?%|\d+(?:\.\d+)?x|10x|4\.2x|2\.4x)$/.test(part)
    ? <span key={`${part}-${index}`} className="metric-badge">{part}</span>
    : part
  );
}

const components: Components = {
  h2({ children }) {
    const text = String(children);
    return <h2 id={slugify(text)}>{children}</h2>;
  },
  p({ children }) {
    const text = String(children);
    const callout = [
      ["💡", "border-blue bg-[#e8f0fe]"],
      ["⚠️", "border-yellow bg-[#fef7e0]"],
      ["✅", "border-green bg-[#e6f4ea]"],
      ["📌", "border-border bg-bg-alt"]
    ].find(([prefix]) => text.startsWith(prefix));

    if (text.trim() === "· · ·") {
      return <div className="my-10 text-center text-2xl tracking-[0.4em] text-muted">· · ·</div>;
    }

    if (callout) {
      return <div className={`my-8 rounded-xl border-l-4 p-5 font-semibold text-primary ${callout[1]}`}>{decorateMetrics(text)}</div>;
    }

    return <p>{decorateMetrics(text)}</p>;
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
