import Link from "next/link";
import { ArrowRight, BadgeCheck, Globe2, SearchCheck, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbJsonLd } from "@/lib/seo";

const markets = [
  ["Delhi & India", "Local SEO, lead generation, Hindi-English audience context, and service landing pages for Indian buyers."],
  ["Germany", "International SEO readiness, English-first positioning, relocation openness, and B2B search demand research."],
  ["Australia", "Service SEO, paid search testing, and content systems for competitive English-language markets."],
  ["UAE", "Performance marketing and SEO strategy for brands selling to fast-moving, trust-sensitive audiences."]
] as const;

const faqs = [
  ["What services does Suraj offer?", "SEO consulting, Google Ads, Meta Ads, content strategy, social media marketing, GA4 reporting, and SEO-friendly web design."],
  ["Can you work with clients outside Delhi?", "Yes. Suraj works remotely with brands in India and is open to opportunities in Germany, Australia, and the UAE."],
  ["Do you improve conversions too?", "Yes. SEO and ads are connected to landing page clarity, CRO recommendations, tracking, and reporting so traffic can turn into leads."],
  ["How do you report marketing performance?", "Reports focus on rankings, traffic quality, CPA, ROAS, leads, conversion paths, and clear next actions instead of vanity metrics."]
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
        <Reveal className="max-w-3xl">
          <p className="label">Markets & Visibility</p>
          <h2 id="geo-title" className="heading-section mt-3 text-4xl md:text-5xl">SEO, CRO, and Reporting for Buyers Across Markets</h2>
          <p className="mt-4 text-lg text-secondary">
            I build pages, campaigns, and reports that help both search engines and real buyers understand what you offer, where you serve, and why your result is worth choosing.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="card h-full p-6 md:p-8">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#e8f0fe] text-blue"><SearchCheck size={22} /></div>
              <h3 className="mt-5 font-jakarta text-2xl font-extrabold">Search visibility with conversion intent</h3>
              <p className="mt-3 text-secondary">
                Technical SEO, content structure, internal links, landing page flow, and GA4 tracking are planned together so traffic has a clean path from impression to inquiry.
              </p>
              <div className="mt-6 grid gap-3 text-sm font-bold text-primary sm:grid-cols-3">
                <span className="rounded-lg bg-bg-alt p-3">SEO audits</span>
                <span className="rounded-lg bg-bg-alt p-3">CRO notes</span>
                <span className="rounded-lg bg-bg-alt p-3">GA4 reports</span>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {markets.map(([market, text], index) => (
              <Reveal key={market} delay={index * 0.03}>
                <article className="card h-full p-5">
                  <div className="flex items-center gap-3">
                    <Globe2 className="text-blue" size={20} />
                    <h3 className="font-jakarta text-lg font-extrabold">{market}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-secondary">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="homepage-faq-title">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="label">FAQ</p>
            <h2 id="homepage-faq-title" className="heading-section mt-3 text-4xl md:text-5xl">Common Questions Before We Work Together</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services/seo-consultant-delhi" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-blue shadow-sm">
                SEO service page <ArrowRight size={15} />
              </Link>
              <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-primary shadow-sm">
                Contact Suraj <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {faqs.map(([question, answer], index) => (
              <Reveal key={question} delay={index * 0.03}>
                <article className="card p-5">
                  <div className="flex items-start gap-3">
                    {index % 2 === 0 ? <BadgeCheck className="mt-1 shrink-0 text-green" size={20} /> : <Target className="mt-1 shrink-0 text-blue" size={20} />}
                    <div>
                      <h3 className="font-jakarta text-lg font-extrabold">{question}</h3>
                      <p className="mt-2 text-sm leading-7 text-secondary">{answer}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumbs) }} />
    </>
  );
}
