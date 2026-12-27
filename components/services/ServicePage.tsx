import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbJsonLd, canonicalUrl, seoDefaults, serviceAreaServed } from "@/lib/seo";
import { getServicePage, servicePages, type ServicePage as ServicePageType } from "@/lib/services";
import site from "@/data/site.json";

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
    image: service.image,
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
      <section className="relative overflow-hidden bg-white" aria-labelledby="service-title">
        <div className="site-container py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-bold text-secondary" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/services" className="hover:text-blue">Services</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-primary">{service.label}</span>
          </nav>
        </div>

        <div className="site-container grid gap-10 pb-20 pt-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:pb-24">
          <Reveal>
            <p className="label">{service.label}</p>
            <h1 id="service-title" className="heading-display mt-4 text-5xl md:text-6xl">{service.h1}</h1>
            <p className="mt-5 max-w-3xl text-xl leading-9 text-secondary">{service.description}</p>
            <p className="mt-4 max-w-2xl text-base font-semibold text-primary">{service.eyebrow}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/#contact">Discuss This Service <ArrowRight size={16} /></Button>
              <Button href="/growth-logs" variant="secondary">Read Growth Logs</Button>
              <Button href="/about" variant="ghost">About Suraj</Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-lg border border-border bg-bg-alt shadow-card">
              <Image
                src={service.image}
                alt={service.imageAlt}
                width={1200}
                height={800}
                sizes="(min-width: 1024px) 56vw, 92vw"
                className="aspect-[3/2] h-full w-full object-cover"
                fetchPriority="high"
                priority
              />
              <div className="grid gap-px bg-border sm:grid-cols-3">
                {service.highlights.map((highlight) => (
                  <div key={highlight.label} className="bg-white p-5">
                    <strong className="block font-jakarta text-2xl font-extrabold text-primary">{highlight.value}</strong>
                    <span className="mt-1 block text-xs font-bold uppercase leading-5 text-secondary">{highlight.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="problem-title">
        <div className="site-container grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="label">Diagnosis</p>
            <h2 id="problem-title" className="heading-section mt-3 text-4xl">The {service.label} Problem I Solve</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border bg-white p-6 shadow-card md:p-8">
              <p className="text-lg leading-8 text-secondary">{service.problem}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Search intent", "User journey", "Measurement"].map((item) => (
                  <span key={item} className="rounded-md bg-bg-alt px-4 py-3 text-sm font-extrabold text-primary">{item}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="process-title">
        <Reveal className="max-w-3xl">
          <p className="label">Process</p>
          <h2 id="process-title" className="heading-section mt-3 text-4xl">{service.slug === "seo-consultant-delhi" ? "My SEO Process (6 steps)" : "My Process"}</h2>
          <p className="mt-4 text-lg text-secondary">A clear sequence keeps the work crawlable for search engines, understandable for users, and measurable for business decisions.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {service.process.map((step, index) => (
            <Reveal key={step} delay={index * 0.03}>
              <article className="h-full rounded-lg border border-border bg-white p-6 shadow-card">
                <p className="text-sm font-extrabold text-blue">Step {index + 1}</p>
                <h3 className="mt-3 font-jakarta text-xl font-extrabold">{step}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding bg-bg-dark text-[#faf9f5]" aria-labelledby="deliverables-title">
        <div className="site-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="text-xs font-semibold text-accent">Deliverables</p>
            <h2 id="deliverables-title" className="heading-section mt-3 text-3xl sm:text-4xl">{service.slug === "seo-consultant-delhi" ? "What you get" : "Practical outputs"}</h2>
            <p className="mt-4 text-base leading-7 text-[#faf9f5]/72 sm:text-lg">No vague strategy deck that disappears after one meeting. These are the assets and decisions that move the work forward.</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-[#faf9f5]/12 bg-[#faf9f5]/[0.05] p-5">
                <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={19} aria-hidden="true" />
                <span className="text-sm font-medium leading-6 sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="case-study-title">
        <Reveal className="card-subtle grid gap-8 p-6 md:p-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="label">Proof</p>
            <h2 id="case-study-title" className="heading-section mt-3 text-3xl sm:text-4xl">{service.slug === "seo-consultant-delhi" ? "Case study (+340% traffic)" : "Case study reference"}</h2>
          </div>
          <div>
            <p className="text-base leading-7 text-secondary sm:text-lg sm:leading-8">{service.caseStudy}</p>
            <Link href="/growth-logs" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-hover hover:text-primary">Explore related Growth Logs <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </section>

      <section className="section-padding border-y border-border bg-bg-alt/60" aria-labelledby="who-for-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">Fit</p>
            <h2 id="who-for-title" className="heading-section mt-3 text-3xl sm:text-4xl">Who this is for</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.whoFor.map((item) => <div key={item} className="card-subtle p-5 text-sm font-semibold text-primary">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="related-services-title">
        <Reveal className="max-w-3xl">
          <p className="label">Next best links</p>
          <h2 id="related-services-title" className="heading-section mt-3 text-3xl sm:text-4xl">Related services</h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">Purposeful internal links help visitors and search engines understand how each service connects.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {relatedServices.map((related) => (
            <Link key={related.slug} href={`/services/${related.slug}`} className="card group grid gap-4 p-5">
              <Image src={related.image} alt={related.imageAlt} width={900} height={600} sizes="(min-width: 768px) 42vw, 92vw" className="aspect-[3/2] w-full rounded-xl object-cover" loading="lazy" />
              <span>
                <span className="block font-serif text-xl font-medium text-primary">{related.label}</span>
                <span className="mt-2 block text-sm leading-6 text-secondary">{related.description}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-hover group-hover:text-primary">View {related.label} <ArrowRight size={15} aria-hidden="true" /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-padding border-y border-border bg-bg-alt/60" aria-labelledby="service-faq-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">FAQ</p>
            <h2 id="service-faq-title" className="heading-section mt-3 text-3xl sm:text-4xl">Frequently asked questions</h2>
          </Reveal>
          <div className="mt-10 grid gap-4">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="card-subtle p-6">
                <h3 className="font-serif text-xl font-medium text-primary">{faq.question}</h3>
                <p className="mt-2.5 text-sm leading-7 text-secondary sm:text-base">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-bg-dark text-[#faf9f5]" aria-labelledby="service-cta-title">
        <div className="site-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-accent"><Sparkles size={15} aria-hidden="true" /> Strategy call</p>
            <h2 id="service-cta-title" className="font-serif text-3xl font-medium sm:text-4xl">Ready to talk about {service.label}?</h2>
            <p className="mt-2 text-[#faf9f5]/75">Direct access to the strategist doing the work. No account layers.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/#contact" variant="accent">Contact me</Button>
            <Button href={site.cv} variant="secondary">Download CV</Button>
          </div>
        </div>
      </section>

      <section className="site-container py-12" aria-label="All service links">
        <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-secondary">
          <Link href="/" className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">Home</Link>
          <Link href="/about" className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">About</Link>
          <Link href="/growth-logs" className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">Growth Logs</Link>
          {servicePages.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`} className="rounded-full border border-border bg-white px-4 py-2 transition-colors hover:border-primary hover:text-primary">{item.label}</Link>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
