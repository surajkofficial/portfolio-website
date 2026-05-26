"use client";

import { Copy, Linkedin, Twitter } from "lucide-react";
import { useMemo, useState } from "react";
import site from "@/data/site.json";
import { type Article } from "@/lib/articles";

export function ShareActions({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false);
  const articleUrl = `${site.url}/growth-logs/${article.slug}`;
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(article.title);
  const actions = useMemo(() => [
    {
      label: "Share on X",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`
    },
    {
      label: "Share on LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
    }
  ], [encodedTitle, encodedUrl]);

  async function copyLink() {
    await navigator.clipboard.writeText(articleUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map(({ label, icon: Icon, href }) => (
        <a
          key={label}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-secondary hover:border-blue hover:text-blue"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          <Icon size={15} /> {label}
        </a>
      ))}
      <button
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-secondary hover:border-blue hover:text-blue"
        type="button"
        onClick={copyLink}
      >
        <Copy size={15} /> {copied ? "Copied" : "Copy Link"}
      </button>
    </div>
  );
}
