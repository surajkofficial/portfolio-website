import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbJsonLd, canonicalUrl, seoDefaults, serviceAreaServed } from "@/lib/seo";
import { getServicePage, servicePages, type ServicePage as ServicePageType } from "@/lib/services";

export function ServicePage({ service }: { service: ServicePageType }) {
  const serviceUrl = canonicalUrl(`/services/${service.slug}`);
  const relatedServices = service.related
    .map((slug) => getServicePage(slug))
    .filter((related): related is ServicePageType => Boolean(related));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.h1,
    alternateName: service.label,
    description: service.description,
    serviceType: service.label,
    url: serviceUrl,
    mainEntityOfPage: serviceUrl,
    image: `${seoDefaults.baseUrl}${service.image}`,
    provider: { "@id": seoDefaults.authorId },
    areaServed: serviceAreaServed,
    audience: service.whoFor.map((name) => ({ "@type": "Audience", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.label} deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item,
          provider: { "@id": seoDefaults.authorId }
        }
      }))
    },
    offers: {
      "@type": "Offer",
      url: serviceUrl,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "Service",
        name: service.label
      }
    }
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.label, path: `/services/${service.slug}` }
  ]);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${serviceUrl}#faq`,
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <section className="relative overflow-hidden bg-bg" aria-labelledby="service-title">
        <div className="site-container pt-6">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs text-secondary" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link href="/services" className="transition-colors hover:text-primary">Services</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="text-primary">{service.label}</span>
          </nav>
        </div>

        <div className="site-container grid gap-10 pb-16 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pb-24">
          <Reveal>
            <p className="label">{service.label}</p>
            <h1 id="service-title" className="heading-display mt-4 text-4xl sm:text-5xl md:text-6xl">
              {service.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">
              {service.description}
            </p>
            <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-[0.04em] text-primary">
              {service.eyebrow}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/#contact">
                Discuss this service <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button href="/growth-logs" variant="secondary">
                Read Growth Logs
              </Button>
              <Button href="/about" variant="ghost">
                About Suraj
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[22px] border border-border bg-white shadow-card">
              <Image
                src={service.image}
                alt={service.imageAlt}
                width={1200}
                height={800}
                sizes="(min-width: 1024px) 52vw, 92vw"
                className="aspect-[3/2] h-full w-full object-cover"
                fetchPriority="high"
                priority
              />
              <div className="grid gap-px border-t border-border bg-border sm:grid-cols-3">
                {service.highlights.map((highlight) => (
                  <div key={highlight.label} className="bg-white p-5">
                    <strong className="block font-serif text-2xl font-normal text-primary tabular-nums sm:text-3xl">
                      {highlight.value}
                    </strong>
                    <span className="mt-1 block font-mono text-[10px] uppercase leading-4 tracking-[0.04em] text-muted">
                      {highlight.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding border-y border-border bg-bg-alt/65" aria-labelledby="problem-title">
        <div className="site-container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="label">01 / Diagnosis</p>
            <h2 id="problem-title" className="heading-section mt-3 text-3xl sm:text-4xl">
              The {service.label} problem I solve
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="card-subtle p-6 md:p-8">
              <p className="text-base leading-7 text-secondary sm:text-lg sm:leading-8">{service.problem}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Search intent", "User journey", "Measurement"].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-border bg-bg px-4 py-3 text-center font-mono text-xs font-medium text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="process-title">
        <Reveal className="max-w-2xl">
          <p className="label">02 / Process</p>
          <h2 id="process-title" className="heading-section mt-3 text-3xl sm:text-4xl">
            {service.slug === "seo-consultant-delhi" ? "Six-step SEO workflow" : "Execution process"}
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            A clear sequence keeps the work crawlable for search engines, intuitive for visitors, and tied directly to business decisions.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {service.process.map((step, index) => (
            <Reveal key={step} delay={index * 0.03}>
              <article className="card h-full p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent tabular-nums">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-normal text-primary">{step}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding bg-bg-dark text-[#f9f8f3]" aria-labelledby="deliverables-title">
        <div className="site-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#f2a082]">03 / Deliverables</p>
            <h2 id="deliverables-title" className="heading-section mt-3 text-3xl text-[#f9f8f3] sm:text-4xl">
              {service.slug === "seo-consultant-delhi" ? "What you get" : "Practical outputs"}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#f9f8f3]/72 sm:text-lg">
              No vague strategy deck that disappears after one meeting. These are the concrete assets and decisions that move performance forward.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-2xl border border-[#f9f8f3]/12 bg-[#f9f8f3]/[0.05] p-5"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#f2a082]" size={19} aria-hidden="true" />
                <span className="text-sm font-medium leading-6 sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="case-study-title">
        <Reveal className="card-subtle grid gap-8 p-6 md:p-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="label">04 / Proof</p>
            <h2 id="case-study-title" className="heading-section mt-3 text-3xl sm:text-4xl">
              {service.slug === "seo-consultant-delhi" ? "Case study (+340% traffic)" : "Case study reference"}
            </h2>
          </div>
          <div>
            <p className="text-base leading-7 text-secondary sm:text-lg sm:leading-8">{service.caseStudy}</p>
            <Link
              href="/growth-logs"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-hover hover:text-primary"
            >
              Explore related Growth Logs <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="section-padding border-y border-border bg-bg-alt/65" aria-labelledby="who-for-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">05 / Fit</p>
            <h2 id="who-for-title" className="heading-section mt-3 text-3xl sm:text-4xl">
              Who this is for
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.whoFor.map((item) => (
              <div key={item} className="card-subtle p-5 text-sm font-semibold text-primary">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="related-services-title">
        <Reveal className="max-w-3xl">
          <p className="label">06 / Next steps</p>
          <h2 id="related-services-title" className="heading-section mt-3 text-3xl sm:text-4xl">
            Related services
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            Purposeful internal links connect complementary growth channels cleanly.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {relatedServices.map((related) => (
            <Link key={related.slug} href={`/services/${related.slug}`} className="card group grid gap-4 p-5">
              <Image
                src={related.image}
                alt={related.imageAlt}
                width={1200}
                height={800}
                sizes="(min-width: 768px) 42vw, 92vw"
                className="aspect-[3/2] w-full rounded-xl object-cover"
                loading="lazy"
              />
              <span>
                <span className="block font-serif text-2xl font-normal text-primary">{related.label}</span>
                <span className="mt-2 block text-sm leading-6 text-secondary">{related.description}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-hover group-hover:text-primary">
                  View {related.label} <ArrowRight size={15} aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-padding border-t border-border bg-bg-alt/65" aria-labelledby="service-faq-title">
        <div className="site-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="label">07 / FAQ</p>
            <h2 id="service-faq-title" className="heading-section mt-3 text-3xl sm:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <div className="divide-y divide-border rounded-[22px] border border-border bg-white px-6 shadow-soft sm:px-8">
            {service.faqs.map((faq, idx) => (
              <details key={faq.question} className="faq-item group py-5" open={idx === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left">
                  <span className="font-serif text-xl font-normal leading-snug text-primary">
                    {faq.question}
                  </span>
                  <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-secondary">
                    <Plus size={16} aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl pr-10 text-sm leading-7 text-secondary sm:text-[15px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container py-12" aria-label="All service links">
        <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-secondary">
          <Link href="/" className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">Home</Link>
          <Link href="/about" className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">About</Link>
          <Link href="/growth-logs" className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">Growth Logs</Link>
          {servicePages.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              aria-current={item.slug === service.slug ? "page" : undefined}
              className={`rounded-full border px-4 py-2 transition-colors ${
                item.slug === service.slug
                  ? "border-[#111110] bg-[#111110] text-[#f9f8f3]"
                  : "border-border bg-white hover:border-primary hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
