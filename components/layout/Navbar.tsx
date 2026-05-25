"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import site from "@/data/site.json";
import { Button } from "@/components/ui/Button";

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
    <header className={`sticky top-0 z-50 border-b border-border transition ${scrolled ? "bg-white/85 shadow-sm backdrop-blur-xl" : "bg-white/95"}`}>
      <div className="site-container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Suraj Chandravanshi home">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue text-sm font-black text-white">SC</span>
          <span className="grid min-w-0 leading-tight">
            <strong className="truncate text-sm font-extrabold text-primary sm:text-base">Suraj Chandravanshi</strong>
            <span className="truncate text-xs font-semibold text-secondary">SEO & Digital Marketing</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-secondary lg:flex" aria-label="Primary navigation">
          {site.nav.map((item) => {
            const isActive = item.href !== "/" && pathname.startsWith(item.href.replace("/#", "/"));
            return (
              <Link key={item.href} href={item.href} className={`relative py-2 transition hover:text-blue ${isActive ? "text-blue" : ""}`}>
                {item.label}
                {isActive ? <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-blue" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/#contact">Let&apos;s Talk</Button>
        </div>

        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-lg border border-border bg-white text-primary lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-border bg-white p-5 shadow-card lg:hidden">
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg px-3 py-4 text-base font-bold text-primary hover:bg-bg-alt">
                {item.label}
              </Link>
            ))}
            <Button href="/#contact" className="mt-3 w-full">Let&apos;s Talk</Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
