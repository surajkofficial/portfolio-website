"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="section-padding site-container" aria-labelledby="contact-title">
      <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        <Reveal>
          <p className="label">06 / Contact</p>
          <h2 id="contact-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[52px]">
            Let&apos;s talk about your <span className="italic">next stage</span> of growth
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            Whether you need a technical SEO audit, GEO / AI-search strategy, paid ads overhaul, or a long-term growth partner — I respond within 24 hours on working days.
          </p>

          <div className="mt-8 grid gap-3">
            <div className="card-subtle flex items-center justify-between gap-2.5 p-3.5 sm:gap-3 sm:p-4">
              <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <strong className="block text-sm font-semibold text-primary">Email</strong>
                  <span className="block break-all text-xs text-secondary sm:truncate sm:text-sm">{site.email}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-bg px-3 text-xs font-semibold text-primary transition-colors hover:border-primary"
              >
                {copied ? <Check size={13} aria-hidden="true" className="text-green" /> : <Copy size={13} aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <a
              className="card-subtle flex items-center justify-between gap-3 p-4 transition-colors hover:border-border-strong"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="flex items-center gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-soft text-green">
                  <MessageCircle size={18} aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-sm font-semibold text-primary">WhatsApp</strong>
                  <span className="block text-sm text-secondary">{site.phone}</span>
                </span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" className="text-muted" />
            </a>

            <a
              className="card-subtle flex items-center justify-between gap-3 p-4 transition-colors hover:border-border-strong"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="flex items-center gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bg-alt text-primary">
                  <Linkedin size={18} aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-sm font-semibold text-primary">LinkedIn</strong>
                  <span className="block text-sm text-secondary">linkedin.com/in/surajkofficial</span>
                </span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" className="text-muted" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="card-subtle grid gap-5 p-6 sm:p-8">
            <div>
              <h3 className="font-serif text-2xl font-medium text-primary">Send a message</h3>
              <p className="mt-1 text-sm text-secondary">Opens your email client pre-filled so your message reaches me directly.</p>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-name" className="text-sm font-medium text-primary">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name…"
                className="min-h-11 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-email" className="text-sm font-medium text-primary">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com…"
                className="min-h-11 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-message" className="text-sm font-medium text-primary">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell me about your website, goals, or timeline…"
                className="rounded-xl border border-border bg-bg px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div aria-live="polite">
              {submitted ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-green-soft p-3.5 text-sm font-medium text-green">
                  <span className="flex items-start gap-2">
                    <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <span>Email draft opened! No mail app? Copy {site.email} directly.</span>
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary shadow-soft hover:bg-bg-alt"
                  >
                    {copied ? "Copied" : "Copy email"}
                  </button>
                </div>
              ) : null}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-[#faf9f5] transition-colors duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:w-fit"
            >
              Send message <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
