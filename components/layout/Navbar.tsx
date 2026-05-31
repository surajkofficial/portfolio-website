"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import site from "@/data/site.json";
import { Button } from "@/components/ui/Button";
import { servicePages } from "@/lib/services";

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
                  <div className="invisible absolute left-1/2 top-full z-50 w-[360px] -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
                    <div className="rounded-2xl border border-border bg-white p-3 shadow-card">
                      <div className="grid gap-1">
                        {servicePages.map((service) => (
                          <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-xl px-4 py-3 transition hover:bg-bg-alt">
                            <span className="block text-sm font-extrabold text-primary">{service.label}</span>
                            <span className="mt-0.5 block text-xs font-semibold leading-5 text-secondary">{service.description}</span>
                          </Link>
                        ))}
                      </div>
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
            <div className="mt-2 rounded-xl bg-bg-alt p-2">
              {servicePages.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="block rounded-lg px-3 py-3 text-sm font-bold text-secondary hover:bg-white hover:text-blue">
                  {service.label}
                </Link>
              ))}
            </div>
            <Button href="/#contact" className="mt-3 w-full">Let&apos;s Talk</Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
