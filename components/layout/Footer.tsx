import Link from "next/link";
import { Instagram, Linkedin, Mail, MessageCircle, Twitter, Youtube } from "lucide-react";
import site from "@/data/site.json";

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
    <footer className="bg-bg-dark text-[#faf9f5]">
      <div className="site-container grid gap-12 py-16 md:grid-cols-[1.4fr_0.8fr_1fr_auto]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span
              className="grid h-9 w-9 place-items-center rounded-full bg-accent font-serif text-base font-medium italic text-[#faf9f5]"
              aria-hidden="true"
            >
              S
            </span>
            <span className="font-serif text-xl font-medium tracking-[-0.015em]">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#faf9f5]/70">
            SEO, paid acquisition, AI search optimization, and AI video creation for brands that value clarity and measurable growth. Based in Delhi, working globally.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#faf9f5]/50">Navigate</p>
          <nav className="mt-4 grid gap-2.5 text-sm text-[#faf9f5]/80" aria-label="Footer navigation">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit transition-colors hover:text-[#faf9f5]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#faf9f5]/50">Services</p>
          <nav className="mt-4 grid gap-2.5 text-sm text-[#faf9f5]/80" aria-label="Footer services">
            {servicesLinks.map((item) => (
              <Link key={item.href} href={item.href} className="w-fit transition-colors hover:text-[#faf9f5]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#faf9f5]/50">Connect</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              aria-label="YouTube"
              href={site.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#faf9f5]/15 text-[#faf9f5]/80 transition-colors hover:border-accent hover:bg-accent hover:text-[#faf9f5]"
            >
              <Youtube size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="LinkedIn"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#faf9f5]/15 text-[#faf9f5]/80 transition-colors hover:border-[#faf9f5]/40 hover:bg-[#faf9f5]/10 hover:text-[#faf9f5]"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="Instagram"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#faf9f5]/15 text-[#faf9f5]/80 transition-colors hover:border-[#faf9f5]/40 hover:bg-[#faf9f5]/10 hover:text-[#faf9f5]"
            >
              <Instagram size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="X"
              href={site.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#faf9f5]/15 text-[#faf9f5]/80 transition-colors hover:border-[#faf9f5]/40 hover:bg-[#faf9f5]/10 hover:text-[#faf9f5]"
            >
              <Twitter size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="Reddit"
              href={site.reddit}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#faf9f5]/15 text-[#faf9f5]/80 transition-colors hover:border-[#faf9f5]/40 hover:bg-[#faf9f5]/10 hover:text-[#faf9f5]"
            >
              <MessageCircle size={16} aria-hidden="true" />
            </a>
            <a
              aria-label="Email"
              href={`mailto:${site.email}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#faf9f5]/15 text-[#faf9f5]/80 transition-colors hover:border-[#faf9f5]/40 hover:bg-[#faf9f5]/10 hover:text-[#faf9f5]"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block text-xs text-[#faf9f5]/60 transition-colors hover:text-[#faf9f5]"
          >
            {site.email}
          </a>
        </div>
      </div>

      <div className="border-t border-[#faf9f5]/10">
        <div className="site-container flex flex-col gap-2 pb-24 pt-5 text-xs text-[#faf9f5]/55 sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pr-40">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span>Delhi, India · Open to remote &amp; relocation</span>
        </div>
      </div>
    </footer>
  );
}
