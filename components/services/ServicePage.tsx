import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbJsonLd, canonicalUrl, seoDefaults } from "@/lib/seo";
import { getServicePage, type ServicePage as ServicePageType } from "@/lib/services";
import site from "@/data/site.json";

export function ServicePage({ service }: { service: ServicePageType }) {
  const serviceUrl = canonicalUrl(`/services/${service.slug}`);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.h1,
    description: service.description,
    serviceType: service.label,
    url: serviceUrl,
    mainEntityOfPage: serviceUrl,
    provider: { "@id": seoDefaults.authorId },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "United Arab Emirates" }
    ],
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
      <section className="site-container py-20" aria-labelledby="service-title">
        <Reveal className="max-w-4xl">
          <p className="label">{service.label}</p>
          <h1 id="service-title" className="heading-display mt-3 text-5xl md:text-6xl">{service.h1}</h1>
          <p className="mt-5 max-w-3xl text-xl text-secondary">{service.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/#contact">Discuss This Service <ArrowRight size={16} /></Button>
            <Button href="/growth-logs" variant="secondary">Read Growth Logs</Button>
            <Button href="/about" variant="ghost">About Suraj</Button>
          </div>
        </Reveal>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="problem-title">
        <div className="site-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="label">Problem</p>
            <h2 id="problem-title" className="heading-section mt-3 text-4xl">The {service.label} Problem I Solve</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-6 md:p-8">
              <p className="text-lg leading-8 text-secondary">{service.problem}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="process-title">
        <Reveal className="max-w-3xl">
          <p className="label">Process</p>
          <h2 id="process-title" className="heading-section mt-3 text-4xl">{service.slug === "seo-consultant-delhi" ? "My SEO Process (6 steps)" : "My Process"}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {service.process.map((step, index) => (
            <Reveal key={step} delay={index * 0.03}>
              <article className="card h-full p-6">
                <p className="text-sm font-extrabold text-blue">Step {index + 1}</p>
                <h3 className="mt-3 font-jakarta text-xl font-extrabold">{step}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="deliverables-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">Deliverables</p>
            <h2 id="deliverables-title" className="heading-section mt-3 text-4xl">{service.slug === "seo-consultant-delhi" ? "What You Get" : "Deliverables"}</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <div key={item} className="card p-5 font-bold text-primary">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="case-study-title">
        <Reveal className="card grid gap-8 p-6 md:p-10 lg:grid-cols-[0.75fr_1.25fr]">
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
            {service.whoFor.map((item) => <div key={item} className="card p-5 font-bold text-primary">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="service-faq-title">
        <Reveal className="max-w-3xl">
          <p className="label">FAQ</p>
          <h2 id="service-faq-title" className="heading-section mt-3 text-4xl">FAQ (3 Qs)</h2>
        </Reveal>
        <div className="mt-10 grid gap-4">
          {service.faqs.map((faq) => (
            <article key={faq.question} className="card p-6">
              <h3 className="font-jakarta text-xl font-extrabold">{faq.question}</h3>
              <p className="mt-3 text-secondary">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding bg-blue text-white" aria-labelledby="service-cta-title">
        <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="service-cta-title" className="font-jakarta text-3xl font-extrabold">Ready to talk about {service.label}?</h2>
            <p className="mt-2 text-white/80">Direct access to the strategist doing the work. No account layers.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/#contact" variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">Contact Me</Button>
            <Button href={site.cv} variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">Download CV</Button>
          </div>
        </div>
      </section>

      <section className="site-container py-12" aria-label="Related service links">
        <div className="flex flex-wrap gap-3 text-sm font-bold text-secondary">
          <Link href="/" className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">Home</Link>
          <Link href="/about" className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">About</Link>
          <Link href="/growth-logs" className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">Growth Logs</Link>
          {service.related.map((slug) => {
            const related = getServicePage(slug);
            if (!related) return null;
            return <Link key={slug} href={`/services/${slug}`} className="rounded-full bg-bg-alt px-4 py-2 hover:text-blue">{related.label}</Link>;
          })}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
