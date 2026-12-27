"use client";

import { Check, Copy, Linkedin, Twitter } from "lucide-react";
import { useMemo, useState } from "react";
import site from "@/data/site.json";
import { type Article } from "@/lib/articles";

export function ShareActions({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false);
  const articleUrl = `${site.url}/growth-logs/${article.slug}`;
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(article.title);
  const actions = useMemo(
    () => [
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
    ],
    [encodedTitle, encodedUrl]
  );

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map(({ label, icon: Icon, href }) => (
        <a
          key={label}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={14} aria-hidden="true" /> {label}
        </a>
      ))}
      <button
        className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
        type="button"
        onClick={copyLink}
      >
        {copied ? <Check size={14} aria-hidden="true" className="text-green" /> : <Copy size={14} aria-hidden="true" />}
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
