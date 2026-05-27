import Link from "next/link";
import { Instagram, Linkedin, Mail, MessageCircle, Twitter } from "lucide-react";
import site from "@/data/site.json";

export function Footer() {
  return (
    <footer className="bg-bg-dark text-white">
      <div className="site-container grid gap-10 py-12 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
        <div>
          <Link href="/" className="font-jakarta text-xl font-extrabold">{site.name}</Link>
          <p className="mt-3 max-w-sm text-sm leading-7 text-white/70">{site.title} · Delhi, India</p>
        </div>

        <nav className="flex flex-wrap gap-4 text-sm font-semibold text-white/70" aria-label="Footer navigation">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">{item.label}</Link>
          ))}
        </nav>

        <div className="flex gap-3 lg:justify-end">
          <a aria-label="LinkedIn" href={site.linkedin} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            <Linkedin size={18} />
          </a>
          <a aria-label="Instagram" href={site.instagram} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            <Instagram size={18} />
          </a>
          <a aria-label="X" href={site.twitter} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            <Twitter size={18} />
          </a>
          <a aria-label="Reddit" href={site.reddit} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            <MessageCircle size={18} />
          </a>
          <a aria-label="Email" href={`mailto:${site.email}`} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
            <Mail size={18} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2025 Suraj Kumar Chandravanshi. All rights reserved.</span>
          <span>Built with Next.js & Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
