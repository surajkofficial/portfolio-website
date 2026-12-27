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

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = email.trim();
    if (!clean) return;
    const subject = encodeURIComponent("Subscribe to Growth Logs");
    const body = encodeURIComponent(`Hi Suraj,\n\nPlease add ${clean} to your Growth Logs email list.\n`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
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
              ? "min-h-10 rounded-full bg-[#141413] px-4 text-sm font-semibold text-[#faf9f5] transition-colors hover:bg-accent"
              : "min-h-11 shrink-0 rounded-full bg-[#141413] px-6 text-sm font-semibold text-[#faf9f5] transition-colors hover:bg-accent"
          }
        >
          {buttonLabel}
        </button>
      </form>
      <div aria-live="polite">
        {submitted ? (
          <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-green">
            <Check size={14} aria-hidden="true" /> Email request opened — hit send to confirm!
          </p>
        ) : null}
      </div>
    </div>
  );
}
