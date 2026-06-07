import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, FileText, LayoutDashboard, Search, Share2, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbJsonLd, canonicalUrl, professionalServiceJsonLd } from "@/lib/seo";
import { servicePages } from "@/lib/services";

const serviceIcons = {
  "seo-consultant-delhi": Search,
  "google-ads-management-india": TrendingUp,
  "meta-ads-facebook-instagram": Target,
  "content-strategy-seo": FileText,
  "social-media-marketing": Share2,
  "analytics-reporting-ga4": BarChart3,
  "web-design-ui-ux-delhi": LayoutDashboard
} as const;

const accentClasses = [
  "bg-[#d93025] text-white",
  "bg-[#fbbc04] text-primary",
  "bg-[#7627bb] text-white",
  "bg-[#188038] text-white",
  "bg-[#0056d6] text-white",
  "bg-[#d7e35f] text-primary",
  "bg-[#1f1f1f] text-white"
] as const;

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Services | SEO, Ads, Content and Analytics" },
  description: "Explore Suraj Kumar Chandravanshi's SEO, Google Ads, Meta Ads, content strategy, social media, analytics, and SEO-friendly web design services.",
  alternates: {
    canonical: canonicalUrl("/services")
  },
  openGraph: {
    type: "website",
    url: canonicalUrl("/services"),
    title: "Digital Marketing Services | SEO, Ads, Content and Analytics",
    description: "SEO, paid ads, content, reporting, and web UX services built around measurable growth.",
    images: [{ url: servicePages[0].image, width: 1200, height: 630, alt: "Digital marketing services by Suraj Kumar Chandravanshi" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services | SEO, Ads, Content and Analytics",
    description: "SEO, paid ads, content, reporting, and web UX services built around measurable growth.",
    images: [servicePages[0].image]
  }
};

export default function ServicesPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${canonicalUrl("/services")}#services-list`,
    name: "Digital Marketing Services",
    itemListElement: servicePages.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: canonicalUrl(`/services/${service.slug}`),
      name: service.label,
      description: service.description
    }))
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" }
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-white" aria-labelledby="services-page-title">
        <div className="site-container py-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-bold text-secondary" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Services</span>
          </nav>
        </div>

        <div className="site-container grid gap-10 pb-16 pt-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:pb-24">
          <Reveal>
            <p className="label">Services</p>
            <h1 id="services-page-title" className="heading-display mt-4 text-5xl md:text-6xl">Growth Services Built For Search, Paid Media and Clear Reporting</h1>
            <p className="mt-5 max-w-3xl text-xl leading-9 text-secondary">
              A focused service stack for brands that need better rankings, cleaner campaigns, stronger content, clearer analytics, and websites that convert.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/#contact">Plan My Growth Stack <ArrowRight size={16} /></Button>
              <Button href="/growth-logs/seo-ranking-case-study" variant="secondary">Read SEO Case Study</Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-lg border border-border bg-white shadow-card">
              <div className="grid grid-cols-2 gap-px bg-border">
                {servicePages.slice(0, 4).map((service, index) => {
                  const Icon = serviceIcons[service.slug as keyof typeof serviceIcons];
                  return (
                    <Link key={service.slug} href={`/services/${service.slug}`} className="group bg-white p-5 transition hover:bg-bg-alt">
                      <span className={`grid h-11 w-11 place-items-center rounded-md ${accentClasses[index]}`}>
                        <Icon size={20} />
                      </span>
                      <strong className="mt-4 block font-jakarta text-lg font-extrabold text-primary">{service.label}</strong>
                      <span className="mt-2 block text-sm leading-6 text-secondary">{service.highlights[0].label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-bg-alt" aria-labelledby="services-grid-title">
        <div className="site-container">
          <Reveal className="max-w-3xl">
            <p className="label">Choose The Right Service</p>
            <h2 id="services-grid-title" className="heading-section mt-3 text-4xl md:text-5xl">Every Service Has A Clear Outcome</h2>
            <p className="mt-4 text-lg text-secondary">Each page explains the problem, process, deliverables, proof, FAQs, and related services so users and search engines understand the offer.</p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {servicePages.map((service, index) => {
              const Icon = serviceIcons[service.slug as keyof typeof serviceIcons];
              return (
                <Reveal key={service.slug} delay={index * 0.03}>
                  <article className="group h-full overflow-hidden rounded-lg border border-border bg-white shadow-card transition hover:border-blue">
                    <Image src={service.image} alt={service.imageAlt} width={900} height={600} sizes="(min-width: 1280px) 31vw, (min-width: 768px) 45vw, 92vw" className="aspect-[3/2] w-full object-cover" loading={index < 2 ? "eager" : "lazy"} />
                    <div className="p-6">
                      <div className="flex items-center gap-3">
                        <span className={`grid h-11 w-11 place-items-center rounded-md ${accentClasses[index % accentClasses.length]}`}>
                          <Icon size={20} />
                        </span>
                        <h3 className="font-jakarta text-xl font-extrabold text-primary">{service.label}</h3>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-secondary">{service.description}</p>
                      <ul className="mt-5 grid gap-2 text-sm font-semibold text-primary">
                        {service.deliverables.slice(0, 3).map((item) => (
                          <li key={item} className="flex gap-2">
                            <CheckCircle2 className="mt-0.5 shrink-0 text-green" size={17} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href={`/services/${service.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-blue">
                        View {service.label} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding site-container" aria-labelledby="services-faq-title">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="label">Common Questions</p>
            <h2 id="services-faq-title" className="heading-section mt-3 text-4xl">Which Service Should You Start With?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4">
              {[
                ["If traffic is low", "Start with SEO consulting and content strategy so the site has clean technical foundations and useful pages."],
                ["If spend is leaking", "Start with Google Ads or Meta Ads audits so tracking, search terms, creative, and landing pages are cleaned before scaling."],
                ["If reporting is confusing", "Start with GA4 analytics and Looker Studio reporting so decisions are based on real source, lead, and conversion data."],
                ["If the website feels unclear", "Start with Web & UI/UX so the page hierarchy, conversion path, Core Web Vitals, and SEO structure improve together."]
              ].map(([question, answer]) => (
                <article key={question} className="rounded-lg border border-border bg-white p-6 shadow-card">
                  <h3 className="font-jakarta text-xl font-extrabold text-primary">{question}</h3>
                  <p className="mt-3 text-secondary">{answer}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-blue text-white" aria-labelledby="services-cta-title">
        <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="services-cta-title" className="font-jakarta text-3xl font-extrabold">Not sure which service fits?</h2>
            <p className="mt-2 text-white/80">Share the current bottleneck and I will point you to the most useful starting point.</p>
          </div>
          <Button href="/#contact" variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">Ask For A Recommendation</Button>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
