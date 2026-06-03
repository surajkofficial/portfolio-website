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

      <section className="section-padding bg-[#101418] text-white" aria-labelledby="deliverables-title">
        <div className="site-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="text-xs font-black uppercase tracking-[0.1em] text-[#d7e35f]">Deliverables</p>
            <h2 id="deliverables-title" className="heading-section mt-3 text-4xl">{service.slug === "seo-consultant-delhi" ? "What You Get" : "Practical Outputs"}</h2>
            <p className="mt-4 text-lg text-white/72">No vague strategy deck that disappears after one meeting. These are the assets and decisions that move the work forward.</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-5">
                <CheckCircle2 className="mt-1 shrink-0 text-[#d7e35f]" size={20} />
                <span className="font-bold leading-7">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="case-study-title">
        <Reveal className="grid gap-8 rounded-lg border border-border bg-white p-6 shadow-card md:p-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="label">Proof</p>
            <h2 id="case-study-title" className="heading-section mt-3 text-4xl">{service.slug === "seo-consultant-delhi" ? "Case Study (+340% traffic)" : "Case Study Reference"}</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-secondary">{service.caseStudy}</p>
            <Link href="/growth-logs" className="mt-6 inline-flex items-center gap-2 font-bold text-blue">Explore related Growth Logs <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="who-for-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">Fit</p>
            <h2 id="who-for-title" className="heading-section mt-3 text-4xl">Who This Is For</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.whoFor.map((item) => <div key={item} className="rounded-lg border border-border bg-white p-5 font-bold text-primary shadow-card">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="related-services-title">
        <Reveal className="max-w-3xl">
          <p className="label">Next Best Links</p>
          <h2 id="related-services-title" className="heading-section mt-3 text-4xl">Related Services</h2>
          <p className="mt-4 text-lg text-secondary">Purposeful internal links help visitors and search engines understand how each service connects.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {relatedServices.map((related) => (
            <Link key={related.slug} href={`/services/${related.slug}`} className="group grid gap-4 rounded-lg border border-border bg-white p-5 shadow-card transition hover:border-blue">
              <Image src={related.image} alt={related.imageAlt} width={900} height={600} sizes="(min-width: 768px) 42vw, 92vw" className="aspect-[3/2] w-full rounded-md object-cover" loading="lazy" />
              <span>
                <span className="block font-jakarta text-xl font-extrabold text-primary">{related.label}</span>
                <span className="mt-2 block text-sm leading-6 text-secondary">{related.description}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-blue">View {related.label} <ArrowRight size={15} /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="service-faq-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">FAQ</p>
            <h2 id="service-faq-title" className="heading-section mt-3 text-4xl">Frequently Asked Questions</h2>
          </Reveal>
          <div className="mt-10 grid gap-4">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="rounded-lg border border-border bg-white p-6 shadow-card">
                <h3 className="font-jakarta text-xl font-extrabold">{faq.question}</h3>
                <p className="mt-3 text-secondary">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-blue text-white" aria-labelledby="service-cta-title">
        <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.1em] text-white/72"><Sparkles size={16} /> Strategy call</p>
            <h2 id="service-cta-title" className="font-jakarta text-3xl font-extrabold">Ready to talk about {service.label}?</h2>
            <p className="mt-2 text-white/80">Direct access to the strategist doing the work. No account layers.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/#contact" variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">Contact Me</Button>
            <Button href={site.cv} variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">Download CV</Button>
          </div>
        </div>
      </section>

      <section className="site-container py-12" aria-label="All service links">
        <div className="flex flex-wrap gap-3 text-sm font-bold text-secondary">
          <Link href="/" className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">Home</Link>
          <Link href="/about" className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">About</Link>
          <Link href="/growth-logs" className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">Growth Logs</Link>
          {servicePages.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`} className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">{item.label}</Link>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
