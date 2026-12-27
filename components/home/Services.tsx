import Link from "next/link";
import { ArrowUpRight, BarChart2, FileText, Layout, Search, Share2, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    title: "Search Engine Optimisation",
    Icon: Search,
    href: "/services/seo-consultant-delhi",
    description: "Technical foundations, search intent mapping, and AI-search readiness built for compounding organic traffic.",
    bullets: ["Technical SEO & Core Web Vitals", "Keyword & intent mapping", "On-page & internal linking", "GEO / AI Overviews readiness"]
  },
  {
    title: "Paid Advertising",
    Icon: TrendingUp,
    href: "/services/google-ads-management-india",
    description: "ROAS-focused campaigns across Google and Meta. Every rupee tracked, tested, and tied to qualified pipeline.",
    bullets: ["Google Ads (Search & Shopping)", "Meta Ads (Facebook & Instagram)", "Creative & A/B copy testing", "Conversion tracking & ROAS"]
  },
  {
    title: "Content Strategy",
    Icon: FileText,
    href: "/services/content-strategy-seo",
    description: "Editorial systems that earn rankings, AI citations, and customer trust — without generic filler.",
    bullets: ["Topical clusters & calendars", "Pillar & comparison pages", "WordPress publishing systems", "Refresh & E-E-A-T audits"]
  },
  {
    title: "Social Media Marketing",
    Icon: Share2,
    href: "/services/social-media-marketing",
    description: "Consistent organic brand presence across LinkedIn, Instagram, and Facebook aligned with buyer intent.",
    bullets: ["Monthly content calendars", "Brand voice positioning", "Community engagement", "Repurposing workflows"]
  },
  {
    title: "Analytics & Reporting",
    Icon: BarChart2,
    href: "/services/analytics-reporting-ga4",
    description: "Decision-ready dashboards that turn GA4, Search Console, and ad metrics into clear next actions.",
    bullets: ["GA4 & event setup", "Search Console diagnostics", "Looker Studio dashboards", "Monthly growth reviews"]
  },
  {
    title: "Web & UI/UX",
    Icon: Layout,
    href: "/services/web-design-ui-ux-delhi",
    description: "Fast, accessible, SEO-friendly landing pages designed to convert mobile and desktop visitors cleanly.",
    bullets: ["Responsive landing pages", "WordPress & Next.js polish", "Conversion rate optimization", "Speed & accessibility tuning"]
  }
] as const;

export function Services() {
  return (
    <section id="services" className="section-padding border-y border-border bg-bg-alt/60" aria-labelledby="services-title">
      <div className="site-container">
        <Reveal className="max-w-2xl">
          <p className="label">Capabilities</p>
          <h2 id="services-title" className="heading-section mt-3 text-[34px] text-primary sm:text-4xl md:text-[46px]">
            Services built around measurable outcomes
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            No bloated retainers or vanity dashboards. Every engagement is scoped around what actually moves rankings, leads, and revenue.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, Icon, href, description, bullets }, index) => (
            <Reveal key={title} delay={index * 0.03}>
              <article className="card group flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-bg text-primary transition-colors group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-medium tracking-[-0.015em] text-primary">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-secondary">{description}</p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-primary">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={href}
                  className="mt-7 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent-hover"
                >
                  View service <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
