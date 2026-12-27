import { NewsletterForm } from "@/components/blog/NewsletterForm";

export function NewsletterCTA() {
  return (
    <section className="border-t border-border bg-bg-alt/60 py-16 pb-24 md:pb-16" aria-labelledby="newsletter-title">
      <div className="site-container card-subtle grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10 md:pr-24 lg:pr-44">
        <div>
          <h2 id="newsletter-title" className="heading-section text-3xl text-primary">
            Get new logs in your inbox
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-secondary sm:text-base">
            No spam, no fluff — one concise email when a new SEO, AI search, or video-growth note is published.
          </p>
          <p className="mt-2 text-xs font-medium text-muted">Join 200+ readers · Unsubscribe anytime</p>
        </div>
        <NewsletterForm inputId="newsletter-email" buttonLabel="Subscribe free" />
      </div>
    </section>
  );
}
