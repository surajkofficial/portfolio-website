import Link from "next/link";
import { ArrowUpRight, Globe2, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AuditLensCard } from "@/components/home/AuditLensCard";
import { breadcrumbJsonLd } from "@/lib/seo";

const markets = [
  ["01", "Delhi & India", "Local SEO, lead generation, Hindi–English buyer context, and high-converting service landing pages."],
  ["02", "Germany", "International SEO readiness, English-first positioning, relocation openness, and B2B search demand research."],
  ["03", "Australia", "Service-sector SEO, paid search testing, and content systems built for competitive English markets."],
  ["04", "UAE", "Performance marketing and organic search strategy tailored to fast-moving, trust-sensitive audiences."]
] as const;

const faqs = [
  ["What services does Suraj offer?", "SEO consulting, GEO / AI search optimization, Google Ads, Meta Ads, AI video editing & generation, content strategy, social media marketing, GA4 reporting, and SEO-friendly web design."],
  ["Can you work with clients outside Delhi?", "Yes. I work remotely with brands across India and globally, and I am open to full-time relocation opportunities in Germany, Australia, and the UAE."],
  ["How do you optimize for both Google and AI search (ChatGPT, Perplexity, AI Overviews)?", "Through clean server-rendered HTML, clear heading hierarchy, direct 40–60 word answers, structured data matching visible copy, verifiable stats, and consistent entity profiles across YouTube, LinkedIn, and X."],
  ["How do you report marketing performance?", "Reports focus on qualified rankings, organic traffic quality, CPA, ROAS, leads, conversion paths, and clear next actions instead of vanity metrics."]
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer
    }
  }))
};

const homeBreadcrumbs = breadcrumbJsonLd([{ name: "Home", path: "/" }]);

export function SeoGrowthBlocks() {
  return (
    <>
      <section className="section-padding site-container" aria-labelledby="geo-title">
        <Reveal className="max-w-2xl">
          <p className="label">Markets &amp; methodology</p>
          <h2 id="geo-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[54px]">
            Built for search, <span className="italic">AI answers</span>, and global buyers
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            Switch between audit lenses to inspect how I connect traditional rankings, AI citations, and conversion clarity.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <AuditLensCard />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {markets.map(([num, market, text], index) => (
              <Reveal key={market} delay={index * 0.04}>
                <article className="card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-muted">{num}</span>
                      <Globe2 className="text-accent" size={17} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-normal text-primary">{market}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-secondary">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-y border-border bg-bg-alt/65" aria-labelledby="homepage-faq-title">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="label">Questions</p>
            <h2 id="homepage-faq-title" className="heading-section mt-3 text-[36px] text-primary sm:text-4xl md:text-[48px]">
              Before we <span className="italic">work together</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
              Straight answers on how I work, what markets I support, and how performance is measured.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/services/seo-consultant-delhi"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary"
              >
                SEO service page <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
              >
                Ask directly <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-border rounded-[22px] border border-border bg-white px-6 shadow-soft sm:px-8">
            {faqs.map(([question, answer], index) => (
              <details key={question} className="faq-item group py-5" open={index === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left">
                  <span className="font-serif text-xl font-normal leading-snug text-primary sm:text-[22px]">
                    {question}
                  </span>
                  <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-secondary">
                    <Plus size={16} aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl pr-10 text-sm leading-7 text-secondary sm:text-[15px]">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumbs) }} />
    </>
  );
}
