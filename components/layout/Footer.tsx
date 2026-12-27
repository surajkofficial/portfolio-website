import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle, Twitter, Youtube } from "lucide-react";
import site from "@/data/site.json";
import { FooterCopyEmail } from "@/components/layout/FooterCopyEmail";

const servicesLinks = [
  { label: "SEO Consulting", href: "/services/seo-consultant-delhi" },
  { label: "Google Ads", href: "/services/google-ads-management-india" },
  { label: "Meta Ads", href: "/services/meta-ads-facebook-instagram" },
  { label: "Content Strategy", href: "/services/content-strategy-seo" },
  { label: "GA4 & Reporting", href: "/services/analytics-reporting-ga4" },
  { label: "Web & UI/UX", href: "/services/web-design-ui-ux-delhi" }
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bg-dark text-[#f9f8f3]">
      {/* Subtle monumental monogram watermark */}
      <div
        className="pointer-events-none absolute -bottom-16 right-4 select-none font-serif text-[260px] font-normal italic leading-none text-[#f9f8f3]/[0.03] md:right-12 md:text-[360px]"
        aria-hidden="true"
      >
        SC
      </div>

      {/* Show-stopping editorial CTA banner */}
      <div className="relative border-b border-[#f9f8f3]/12">
        <div className="site-container flex flex-col justify-between gap-8 py-16 md:py-24 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
              Available for full-time · freelance · remote
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.03] tracking-[-0.03em] text-[#f9f8f3] sm:text-6xl lg:text-[72px]">
              Let&apos;s build growth that{" "}
              <span className="italic text-[#f2a082]">actually compounds.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#f9f8f3] transition-colors hover:bg-accent-hover"
            >
              Start a project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <FooterCopyEmail email={site.email} />
          </div>
        </div>
      </div>

      {/* Multi-column footer directory */}
      <div className="site-container relative grid gap-12 py-14 md:grid-cols-[1.4fr_0.8fr_1fr_auto]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span
              className="grid h-9 w-9 place-items-center rounded-full bg-accent font-serif text-base font-medium italic text-[#f9f8f3]"
              aria-hidden="true"
            >
              S
            </span>
            <span className="font-serif text-xl font-medium tracking-[-0.015em]">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#f9f8f3]/65">
            SEO, paid acquisition, AI search optimization (GEO), and AI video storytelling. Based in Delhi — working with ambitious brands worldwide.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#f9f8f3]/45">Navigate</p>
          <nav className="mt-4 grid gap-2.5 text-sm text-[#f9f8f3]/80" aria-label="Footer navigation">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit transition-colors hover:text-[#f9f8f3]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#f9f8f3]/45">Services</p>
          <nav className="mt-4 grid gap-2.5 text-sm text-[#f9f8f3]/80" aria-label="Footer services">
            {servicesLinks.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit transition-colors hover:text-[#f9f8f3]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#f9f8f3]/45">Connect</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              aria-label="YouTube"
              href={site.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#f9f8f3]/15 text-[#f9f8f3]/80 transition-colors hover:border-accent hover:bg-accent hover:text-[#f9f8f3]"
            >
              <Youtube size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="LinkedIn"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#f9f8f3]/15 text-[#f9f8f3]/80 transition-colors hover:border-[#f9f8f3]/40 hover:bg-[#f9f8f3]/10 hover:text-[#f9f8f3]"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="Instagram"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#f9f8f3]/15 text-[#f9f8f3]/80 transition-colors hover:border-[#f9f8f3]/40 hover:bg-[#f9f8f3]/10 hover:text-[#f9f8f3]"
            >
              <Instagram size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="X"
              href={site.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#f9f8f3]/15 text-[#f9f8f3]/80 transition-colors hover:border-[#f9f8f3]/40 hover:bg-[#f9f8f3]/10 hover:text-[#f9f8f3]"
            >
              <Twitter size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="Reddit"
              href={site.reddit}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#f9f8f3]/15 text-[#f9f8f3]/80 transition-colors hover:border-[#f9f8f3]/40 hover:bg-[#f9f8f3]/10 hover:text-[#f9f8f3]"
            >
              <MessageCircle size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="Email"
              href={`mailto:${site.email}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#f9f8f3]/15 text-[#f9f8f3]/80 transition-colors hover:border-[#f9f8f3]/40 hover:bg-[#f9f8f3]/10 hover:text-[#f9f8f3]"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#f9f8f3]/10">
        <div className="site-container flex flex-col gap-2 pb-24 pt-5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#f9f8f3]/50 sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pr-40">
          <span>© 2026 {site.name}</span>
          <span>Delhi, IN · Open to Germany, Australia &amp; UAE</span>
        </div>
      </div>
    </footer>
  );
}
