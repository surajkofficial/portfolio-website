"use client";

import { FormEvent, useState } from "react";
import { Check } from "lucide-react";
import site from "@/data/site.json";

type NewsletterFormProps = {
  inputId: string;
  buttonLabel?: string;
  compact?: boolean;
};

export function NewsletterForm({
  inputId,
  buttonLabel = "Subscribe free",
  compact = false
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = email.trim();
    if (!clean) return;
    const subject = encodeURIComponent("Subscribe to Growth Logs");
    const body = encodeURIComponent(`Hi Suraj,\n\nPlease add ${clean} to your Growth Logs email list.\n`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={onSubmit}
        className={compact ? "mt-4 grid gap-2.5" : "flex flex-col gap-3 sm:flex-row"}
      >
        <label className="sr-only" htmlFor={inputId}>
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com…"
          className={
            compact
              ? "min-h-10 rounded-full border border-border bg-bg px-4 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
              : "min-h-11 rounded-full border border-border bg-bg px-4 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          }
        />
        <button
          type="submit"
          className={
            compact
              ? "min-h-10 rounded-full bg-[#111110] px-4 text-sm font-semibold text-[#f9f8f3] transition-colors hover:bg-accent"
              : "min-h-11 shrink-0 rounded-full bg-[#111110] px-6 text-sm font-semibold text-[#f9f8f3] transition-colors hover:bg-accent"
          }
        >
          {buttonLabel}
        </button>
      </form>
      <div aria-live="polite">
        {submitted ? (
          <p className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-green">
            <Check size={14} aria-hidden="true" />
            <span>Email draft opened!</span>
            <button
              type="button"
              onClick={copyAddress}
              className="underline decoration-green/40 underline-offset-2 hover:text-primary"
            >
              {copied ? "Copied email" : `Copy ${site.email}`}
            </button>
          </p>
        ) : null}
      </div>
    </div>
  );
}
