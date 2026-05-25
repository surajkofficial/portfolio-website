export function NewsletterCTA() {
  return (
    <section className="bg-bg-alt py-16" aria-labelledby="newsletter-title">
      <div className="site-container grid gap-6 rounded-2xl bg-white p-6 shadow-card md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <div>
          <h2 id="newsletter-title" className="heading-section text-3xl">Get new logs in your inbox.</h2>
          <p className="mt-3 text-secondary">No spam, no fluff — just one email when a new article drops. Usually once a week.</p>
          <p className="mt-2 text-sm font-semibold text-muted">Join 200+ readers · Unsubscribe anytime</p>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" required placeholder="Email address" className="min-h-12 rounded-lg border border-border px-4" />
          <button className="min-h-12 rounded-lg bg-blue px-6 font-bold text-white" type="submit">Subscribe free</button>
        </form>
      </div>
    </section>
  );
}
