import Link from "next/link";
import { ArrowRight, BarChart2, FileText, Layout, Search, Share2, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  ["Search Engine Optimisation", Search, "/services/seo-consultant-delhi", "bg-[#ff6b4a] text-white", "hover:border-l-[#ff6b4a]", "Full-funnel organic strategy from technical foundations to content authority. Built for sustainable, compound growth.", ["Technical SEO audits", "Keyword research & mapping", "On-page optimisation", "Link acquisition strategy", "Competitor gap analysis"]],
  ["Paid Advertising", TrendingUp, "/services/google-ads-management-india", "bg-[#fbbc04] text-primary", "hover:border-l-[#fbbc04]", "ROAS-focused campaigns across Google and Meta. Every rupee tracked, every audience tested, every decision data-backed.", ["Google Ads (Search, Display, Shopping)", "Meta Ads (Facebook & Instagram)", "Audience segmentation & testing", "A/B copy & creative testing", "Performance reporting dashboards"]],
  ["Content Strategy", FileText, "/services/content-strategy-seo", "bg-[#34a853] text-white", "hover:border-l-[#34a853]", "Editorial content systems that rank and convert. Blog strategies, pillar pages, and conversion-focused copywriting.", ["SEO content calendars", "Pillar & cluster architecture", "WordPress publishing & management", "Conversion copywriting", "Blog performance audits"]],
  ["Social Media Marketing", Share2, "/services/social-media-marketing", "bg-[#9334e6] text-white", "hover:border-l-[#9334e6]", "Organic social strategies for LinkedIn, Instagram, and Facebook — built around brand consistency and audience engagement.", ["Content calendar creation", "Brand voice development", "Community management", "Organic growth strategies"]],
  ["Analytics & Reporting", BarChart2, "/services/analytics-reporting-ga4", "bg-[#1a73e8] text-white", "hover:border-l-[#1a73e8]", "Clear, decision-ready dashboards that turn GA4, Search Console, and ad data into actions leadership can act on.", ["GA4 setup & configuration", "Google Search Console analysis", "Custom Looker Studio dashboards", "Monthly performance reporting"]],
  ["Web & UI/UX", Layout, "/services/web-design-ui-ux-delhi", "bg-[#1f1f1f] text-white", "hover:border-l-[#1f1f1f]", "SEO-friendly web builds and UI/UX improvements that improve Core Web Vitals, reduce bounce, and increase conversions.", ["WordPress development", "Landing page design", "CRO (Conversion Rate Optimisation)", "Core Web Vitals optimisation"]]
] as const;

export function Services() {
  return (
    <section id="services" className="section-padding bg-bg-alt" aria-labelledby="services-title">
      <div className="site-container">
        <Reveal className="max-w-3xl">
          <p className="label">What I Do</p>
          <h2 id="services-title" className="heading-section mt-3 text-4xl md:text-5xl">Digital Marketing Services Built Around Measurable Outcomes</h2>
          <p className="mt-4 text-lg text-secondary">No bloated retainers. No vanity metrics. Every engagement is scoped around what actually moves the business forward.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(([title, Icon, href, accent, borderAccent, description, bullets], index) => (
            <Reveal key={title} delay={index * 0.03}>
              <article className={`card group h-full border-l-4 border-l-transparent p-6 ${borderAccent}`}>
                <div className={`grid h-12 w-12 place-items-center rounded-xl ${accent}`}><Icon size={22} /></div>
                <h3 className="mt-6 font-jakarta text-xl font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{description}</p>
                <ul className="mt-5 space-y-2 text-sm font-semibold text-primary">
                  {bullets.map((bullet) => <li key={bullet}>- {bullet}</li>)}
                </ul>
                <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-blue">
                  View service <ArrowRight size={15} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
