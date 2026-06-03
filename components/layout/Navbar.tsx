"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, ChevronDown, FileText, LayoutDashboard, Menu, Search, Share2, Target, TrendingUp, X } from "lucide-react";
import { useEffect, useState } from "react";
import site from "@/data/site.json";
import { Button } from "@/components/ui/Button";

type MenuItem = {
  label: string;
  href: string;
  text: string;
  icon: typeof Search;
  color: string;
};

const serviceGroups = [
  {
    title: "Growth strategy",
    items: [
      { label: "SEO Consulting", href: "/services/seo-consultant-delhi", text: "Technical audits, search intent, rankings, and organic growth.", icon: Search, color: "bg-[#ff6b4a] text-white" },
      { label: "Google Ads", href: "/services/google-ads-management-india", text: "Cleaner search campaigns, CPA control, and ROAS reporting.", icon: TrendingUp, color: "bg-[#fbbc04] text-primary" },
      { label: "Meta Ads", href: "/services/meta-ads-facebook-instagram", text: "Creative testing and paid social campaigns that convert.", icon: Target, color: "bg-[#9334e6] text-white" }
    ]
  },
  {
    title: "Execution systems",
    items: [
      { label: "Content Strategy", href: "/services/content-strategy-seo", text: "Topic clusters, content briefs, and internal link systems.", icon: FileText, color: "bg-[#34a853] text-white" },
      { label: "Social Media", href: "/services/social-media-marketing", text: "Content calendars, brand voice, and organic publishing rhythm.", icon: Share2, color: "bg-[#1a73e8] text-white" },
      { label: "Analytics & Reporting", href: "/services/analytics-reporting-ga4", text: "GA4 dashboards, Search Console, and decision-ready reporting.", icon: BarChart3, color: "bg-[#d7e35f] text-primary" },
      { label: "Web & UI/UX", href: "/services/web-design-ui-ux-delhi", text: "SEO-friendly pages, Core Web Vitals, and conversion paths.", icon: LayoutDashboard, color: "bg-[#1f1f1f] text-white" }
    ]
  }
] satisfies Array<{ title: string; items: MenuItem[] }>;

const mobileServices = serviceGroups.flatMap((group) => group.items) satisfies MenuItem[];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`sticky top-0 z-50 border-b border-border transition ${scrolled ? "bg-white/88 shadow-sm backdrop-blur-xl" : "bg-white/95"}`}>
      <div className="site-container flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Suraj Chandravanshi home">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue text-sm font-black text-white shadow-sm ring-4 ring-[#e8f0fe]">SC</span>
          <span className="grid min-w-0 leading-tight">
            <strong className="truncate text-sm font-extrabold text-primary sm:text-base">Suraj Chandravanshi</strong>
            <span className="truncate text-xs font-semibold text-secondary">SEO & Digital Marketing</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-white/85 p-1 text-sm font-bold text-secondary shadow-sm lg:flex" aria-label="Primary navigation">
          {site.nav.map((item) => {
            const isActive = item.href !== "/" && pathname.startsWith(item.href.replace("/#", "/"));
            if (item.label === "Services") {
              const servicesActive = pathname.startsWith("/services");
              return (
                <div key={item.href} className="group relative">
                  <Link href={item.href} className={`flex items-center gap-1 rounded-full px-4 py-2.5 transition hover:bg-[#e8f0fe] hover:text-blue ${servicesActive ? "bg-[#e8f0fe] text-blue" : ""}`}>
                    Services <ChevronDown size={14} />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="grid gap-5 rounded-lg border border-border bg-white p-5 shadow-card md:grid-cols-2">
                      {serviceGroups.map((group) => (
                        <div key={group.title}>
                          <p className="mb-4 text-xs font-black uppercase text-primary">{group.title}</p>
                          <div className="grid gap-2">
                            {group.items.map((service) => {
                              const Icon = service.icon;
                              return (
                                <Link key={service.href} href={service.href} className="grid grid-cols-[40px_1fr] gap-3 rounded-lg p-3 transition hover:bg-bg-alt focus-visible:bg-bg-alt">
                                  <span className={`grid h-9 w-9 place-items-center rounded-md ${service.color}`}><Icon size={18} /></span>
                                  <span>
                                    <span className="block text-sm font-extrabold text-primary">{service.label}</span>
                                    <span className="mt-0.5 block text-xs font-semibold leading-5 text-secondary">{service.text}</span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                      <Link href="/#contact" className="col-span-full grid grid-cols-[40px_1fr_auto] items-center gap-3 rounded-lg bg-[#1f1f1f] p-4 text-white transition hover:bg-black focus-visible:bg-black">
                        <span className="grid h-9 w-9 place-items-center rounded-md bg-white text-primary"><Target size={18} /></span>
                        <span>
                          <span className="block text-sm font-extrabold">Need a custom growth plan?</span>
                          <span className="mt-0.5 block text-xs font-semibold leading-5 text-white/70">Tell me your market, budget, and current bottleneck.</span>
                        </span>
                        <span className="text-xs font-black uppercase text-white/70">Contact</span>
                      </Link>
                      </div>
                  </div>
                </div>
              );
            }

            return (
              <Link key={item.href} href={item.href} className={`rounded-full px-4 py-2.5 transition hover:bg-[#e8f0fe] hover:text-blue ${isActive ? "bg-[#e8f0fe] text-blue" : ""}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/#contact">Let&apos;s Talk</Button>
        </div>

        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-white text-primary shadow-sm lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-[72px] z-40 border-b border-border bg-white p-5 shadow-card lg:hidden">
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg px-3 py-4 text-base font-bold text-primary hover:bg-bg-alt">
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid gap-2 rounded-lg bg-bg-alt p-2">
              {mobileServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Link key={service.href} href={service.href} className="grid grid-cols-[36px_1fr] gap-3 rounded-lg bg-white px-3 py-3 text-sm font-bold text-primary shadow-sm">
                    <span className={`grid h-9 w-9 place-items-center rounded-md ${service.color}`}><Icon size={17} /></span>
                    <span>
                      <span className="block">{service.label}</span>
                      <span className="mt-0.5 block text-xs font-semibold leading-5 text-secondary">{service.text}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <Button href="/#contact" className="mt-3 w-full">Let&apos;s Talk</Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
