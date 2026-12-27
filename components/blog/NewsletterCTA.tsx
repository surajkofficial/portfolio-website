export function NewsletterCTA() {
  return (
    <section className="border-t border-border bg-bg-alt/60 py-16" aria-labelledby="newsletter-title">
      <div className="site-container card-subtle grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <div>
          <h2 id="newsletter-title" className="heading-section text-3xl text-primary">Get new logs in your inbox</h2>
          <p className="mt-2.5 text-sm leading-6 text-secondary sm:text-base">
            No spam, no fluff — one concise email when a new SEO or AI-growth note is published.
          </p>
          <p className="mt-2 text-xs font-medium text-muted">Join 200+ readers · Unsubscribe anytime</p>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            placeholder="you@company.com…"
            className="min-h-11 rounded-full border border-border bg-bg px-4 text-sm text-primary placeholder:text-muted focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          <button
            className="min-h-11 rounded-full bg-[#141413] px-6 text-sm font-semibold text-[#faf9f5] transition-colors hover:bg-accent"
            type="submit"
          >
            Subscribe free
          </button>
        </form>
      </div>
    </section>
  );
}
