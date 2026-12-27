"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function FooterCopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f9f8f3]/25 px-5 py-2.5 text-sm font-medium text-[#f9f8f3] transition-colors hover:border-accent hover:bg-accent"
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      {copied ? "Email copied" : email}
    </button>
  );
}
