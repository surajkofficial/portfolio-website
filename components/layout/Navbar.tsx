import Link from "next/link";
import { ArrowUpRight, BarChart3, ChevronDown, FileText, LayoutDashboard, Search, Share2, Target, TrendingUp } from "lucide-react";
import site from "@/data/site.json";
import { Button } from "@/components/ui/Button";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";
import { NavActiveLink } from "@/components/layout/NavActiveLink";
import { DelhiClock } from "@/components/layout/DelhiClock";

const serviceGroups = [
  {
    title: "Growth strategy",
    items: [
      { label: "SEO Consulting", href: "/services/seo-consultant-delhi", text: "Technical audits, search intent, rankings, and organic growth.", icon: Search },
      { label: "Google Ads", href: "/services/google-ads-management-india", text: "Search campaigns, CPA control, and ROAS reporting.", icon: TrendingUp },
      { label: "Meta Ads", href: "/services/meta-ads-facebook-instagram", text: "Creative testing and paid social campaigns that convert.", icon: Target }
    ]
  },
  {
    title: "Execution systems",
    items: [
      { label: "Content Strategy", href: "/services/content-strategy-seo", text: "Topic clusters, content briefs, and internal link systems.", icon: FileText },
      { label: "Social Media", href: "/services/social-media-marketing", text: "Content calendars, brand voice, and publishing rhythm.", icon: Share2 },
      { label: "Analytics & Reporting", href: "/services/analytics-reporting-ga4", text: "GA4 dashboards, Search Console, and clear reporting.", icon: BarChart3 },
      { label: "Web & UI/UX", href: "/services/web-design-ui-ux-delhi", text: "SEO-friendly pages, Core Web Vitals, and conversion paths.", icon: LayoutDashboard }
    ]
  }
];

const mobileServices = serviceGroups.flatMap((group) =>
  group.items.map(({ label, href, text }) => ({ label, href, text }))
);

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg/85 backdrop-blur-md">
      <div className="site-container flex h-[74px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="Suraj Chandravanshi home">
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#111110] font-serif text-base font-medium italic text-[#f9f8f3] transition-colors group-hover:bg-accent"
              aria-hidden="true"
            >
              S
            </span>
            <span className="grid min-w-0 leading-tight">
              <strong className="truncate font-serif text-[19px] font-medium tracking-[-0.02em] text-primary">
                Suraj Chandravanshi
              </strong>
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                Growth · GEO · AI Video
              </span>
            </span>
          </Link>
          <DelhiClock />
        </div>

        <nav className="hidden items-center gap-0.5 text-sm font-medium text-secondary lg:flex" aria-label="Primary navigation">
          {site.nav.map((item) => {
            if (item.label === "Services") {
              return (
                <div key={item.href} className="group relative">
                  <NavActiveLink href={item.href} className="flex items-center gap-1">
                    Services <ChevronDown size={14} aria-hidden="true" className="opacity-70" />
                  </NavActiveLink>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="grid gap-6 rounded-2xl border border-border bg-white p-6 shadow-card-hover md:grid-cols-2">
                      {serviceGroups.map((group) => (
                        <div key={group.title}>
                          <p className="mb-3 px-2 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">{group.title}</p>
                          <div className="grid gap-1">
                            {group.items.map((service) => {
                              const Icon = service.icon;
                              return (
                                <Link
                                  key={service.href}
                                  href={service.href}
                                  className="grid grid-cols-[34px_1fr] gap-3 rounded-xl p-2.5 transition-colors hover:bg-bg-alt focus-visible:bg-bg-alt"
                                >
                                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-bg-alt text-primary">
                                    <Icon size={16} aria-hidden="true" />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-semibold text-primary">{service.label}</span>
                                    <span className="mt-0.5 block text-xs leading-5 text-secondary">{service.text}</span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                      <Link
                        href="/#contact"
                        className="col-span-full flex items-center justify-between gap-4 rounded-xl bg-[#111110] px-5 py-4 text-[#f9f8f3] transition-colors hover:bg-[#262522]"
                      >
                        <div>
                          <span className="block text-sm font-semibold">Need a tailored growth roadmap?</span>
                          <span className="mt-0.5 block text-xs text-[#f9f8f3]/70">Share your market, goals, and current bottleneck.</span>
                        </div>
                        <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-accent" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <NavActiveLink key={item.href} href={item.href}>
                {item.label}
              </NavActiveLink>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/#contact">Let&apos;s talk</Button>
        </div>

        <MobileNavDrawer navItems={site.nav} services={mobileServices} />
      </div>
    </header>
  );
}
