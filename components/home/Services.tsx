"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BarChart2, Check, FileText, Layout, Search, Share2, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    num: "01",
    title: "Search Engine Optimisation",
    short: "Rankings & AI Search",
    Icon: Search,
    href: "/services/seo-consultant-delhi",
    summary: "Technical foundations, search intent mapping, internal links, and GEO / AI Overviews readiness engineered for compounding organic traffic.",
    deliverables: ["Technical SEO & Core Web Vitals audit", "Commercial keyword & intent mapping", "On-page hierarchy & internal link hubs", "GEO / AI Overviews & schema setup"]
  },
  {
    num: "02",
    title: "Paid Advertising",
    short: "Google & Meta ROAS",
    Icon: TrendingUp,
    href: "/services/google-ads-management-india",
    summary: "ROAS-focused acquisition across Google and Meta. Every rupee tracked, tested, and tied directly to qualified pipeline instead of vanity clicks.",
    deliverables: ["Google Search, Display & Shopping", "Meta Ads creative & audience testing", "Negative keyword & match-type rebuild", "Conversion tracking & ROAS reporting"]
  },
  {
    num: "03",
    title: "Content Strategy",
    short: "Editorial Systems",
    Icon: FileText,
    href: "/services/content-strategy-seo",
    summary: "High-trust editorial systems built to earn organic rankings, AI assistant citations, and buyer confidence without generic filler.",
    deliverables: ["Topical clusters & monthly calendars", "Pillar, guide & comparison pages", "WordPress publishing workflows", "Content refresh & E-E-A-T audits"]
  },
  {
    num: "04",
    title: "Social Media Marketing",
    short: "Brand Distribution",
    Icon: Share2,
    href: "/services/social-media-marketing",
    summary: "Consistent organic brand presence across LinkedIn, Instagram, and YouTube Shorts aligned tightly with brand voice and growth goals.",
    deliverables: ["Platform-specific content calendars", "Brand voice & hook frameworks", "Short-form AI video storytelling", "Organic growth & repurposing rhythm"]
  },
  {
    num: "05",
    title: "Analytics & Reporting",
    short: "GA4 & Attribution",
    Icon: BarChart2,
    href: "/services/analytics-reporting-ga4",
    summary: "Clean, decision-ready dashboards that translate GA4, Search Console, and ad spend data into clear weekly actions for leadership.",
    deliverables: ["GA4 event & conversion architecture", "Search Console growth diagnostics", "Custom Looker Studio dashboards", "Plain-English executive summaries"]
  },
  {
    num: "06",
    title: "Web & UI/UX",
    short: "Speed & Conversion",
    Icon: Layout,
    href: "/services/web-design-ui-ux-delhi",
    summary: "Fast, accessible, SEO-ready websites and landing pages designed to convert mobile and desktop visitors with zero visual friction.",
    deliverables: ["Responsive editorial landing pages", "WordPress & Next.js polish", "Conversion rate optimization (CRO)", "Lighthouse & Core Web Vitals tuning"]
  }
] as const;

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = services[activeIndex];
  const ActiveIcon = current.Icon;

  function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const nextIdx =
      event.key === "ArrowDown"
        ? (idx + 1) % services.length
        : (idx - 1 + services.length) % services.length;
    setActiveIndex(nextIdx);
    document.getElementById(`service-tab-${services[nextIdx].num}`)?.focus();
  }

  return (
    <section id="services" className="section-padding border-y border-border bg-bg-alt/65" aria-labelledby="services-title">
      <div className="site-container">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="label">02 / Capabilities</p>
            <h2 id="services-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[56px]">
              Six disciplines, <span className="italic">one growth system</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            View all service pages <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          {/* Interactive numbered editorial list */}
          <div
            className="divide-y divide-border border-y border-border"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Services"
          >
            {services.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div key={service.num}>
                  <button
                    id={`service-tab-${service.num}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`service-panel-${service.num}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => onTabKeyDown(e, idx)}
                    className={`group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors ${
                      isSelected ? "text-primary" : "text-secondary hover:text-primary"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isSelected ? "text-accent" : "text-muted"
                        }`}
                      >
                        {service.num}
                      </span>
                      <div>
                        <span
                          className={`block font-serif text-2xl font-normal tracking-[-0.02em] transition-transform duration-200 sm:text-3xl ${
                            isSelected ? "translate-x-1 text-primary" : "group-hover:translate-x-1"
                          }`}
                        >
                          {service.title}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.05em] text-muted sm:hidden">
                          {service.short}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden font-mono text-[11px] uppercase tracking-[0.05em] text-muted sm:inline">
                        {service.short}
                      </span>
                      <span
                        className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-200 ${
                          isSelected
                            ? "border-accent bg-accent text-[#f9f8f3]"
                            : "border-border bg-white text-secondary group-hover:border-primary group-hover:text-primary"
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </button>

                  {/* Mobile inline detail */}
                  {isSelected ? (
                    <div className="panel-fade pb-6 pl-9 pr-2 lg:hidden">
                      <p className="text-sm leading-6 text-secondary">{service.summary}</p>
                      <ul className="mt-4 space-y-2 text-sm text-primary">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={service.href}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-hover"
                      >
                        Explore {service.title} <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Sticky desktop spotlight preview */}
          <div className="hidden lg:sticky lg:top-24 lg:block">
            <article
              key={current.num}
              id={`service-panel-${current.num}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${current.num}`}
              className="panel-fade overflow-hidden rounded-[24px] border border-[#262522] bg-[#111110] p-9 text-[#f9f8f3] shadow-card-hover"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-[#f9f8f3]">
                  <ActiveIcon size={22} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#f9f8f3]/50 tabular-nums">
                  {current.num} / 06
                </span>
              </div>

              <h3 className="mt-7 font-serif text-3xl font-normal leading-tight tracking-[-0.02em] text-[#f9f8f3]">
                {current.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#f9f8f3]/72">{current.summary}</p>

              <ul className="mt-7 space-y-3 border-t border-[#f9f8f3]/12 pt-6 text-sm text-[#f9f8f3]/90">
                {current.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#f2a082]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={current.href}
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f9f8f3] px-5 py-2.5 text-sm font-semibold text-[#111110] transition-colors hover:bg-accent hover:text-[#f9f8f3]"
              >
                Explore full service <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
