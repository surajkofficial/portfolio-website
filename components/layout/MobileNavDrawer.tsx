"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import site from "@/data/site.json";
import { Button } from "@/components/ui/Button";

type NavItem = { label: string; href: string };
type ServiceItem = { label: string; href: string; text: string };

type MobileNavDrawerProps = {
  navItems: readonly NavItem[];
  services: readonly ServiceItem[];
};

export function MobileNavDrawer({ navItems, services }: MobileNavDrawerProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setServicesOpen(false);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closeDrawer() {
    setOpen(false);
    setServicesOpen(false);
  }

  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/");

  const panel = open ? (
    <div
      id="mobile-nav-panel"
      className="fixed inset-x-0 bottom-0 top-[75px] z-[60] overflow-y-auto overscroll-contain border-t border-border bg-bg pb-[calc(2rem+env(safe-area-inset-bottom))]"
    >
      <nav className="site-container flex flex-col py-5" aria-label="Mobile navigation">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
            <span>Menu</span>
            <ChevronRight size={11} aria-hidden="true" />
            <span className="text-primary">{servicesOpen ? "Services" : "Explore"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
            Delhi · Remote
          </span>
        </div>

        <div className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border bg-white px-4 shadow-subtle">
          {navItems.map((item, index) => {
            const indexLabel = `0${index + 1}`;
            const isRoute = item.href.startsWith("/") && !item.href.startsWith("/#");
            const isActive = isRoute && (pathname === item.href || pathname.startsWith(`${item.href}/`));

            if (item.label === "Services") {
              return (
                <div key={item.href} className="min-w-0 py-1.5">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services-submenu"
                    className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-bg-alt/70"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="font-mono text-[11px] font-medium text-muted tabular-nums">
                        {indexLabel}
                      </span>
                      <span
                        className={`font-serif text-[22px] font-medium tracking-[-0.015em] ${
                          isServicesActive || servicesOpen ? "text-accent" : "text-primary"
                        }`}
                      >
                        Services
                      </span>
                      <span className="rounded-full border border-border bg-bg px-2 py-0.5 font-mono text-[10px] font-semibold text-secondary tabular-nums">
                        {services.length}
                      </span>
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                        servicesOpen
                          ? "border-accent bg-accent text-[#f9f8f3]"
                          : "border-border bg-bg text-primary"
                      }`}
                    >
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  {servicesOpen && (
                    <div
                      id="mobile-services-submenu"
                      className="mb-2 mt-1 w-full min-w-0 overflow-hidden rounded-xl border border-border bg-bg/75 p-3"
                    >
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-2">
                        <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                          <span>Home</span>
                          <ChevronRight size={11} aria-hidden="true" />
                          <span className="font-semibold text-accent">Services</span>
                        </div>
                        <Link
                          href="/services"
                          onClick={closeDrawer}
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-primary transition-colors hover:text-accent"
                        >
                          All overview <ArrowUpRight size={11} aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="flex min-w-0 flex-col gap-1 border-l-2 border-accent/35 pl-2.5">
                        {services.map((service) => {
                          const serviceActive = pathname === service.href;
                          return (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={closeDrawer}
                              aria-current={serviceActive ? "page" : undefined}
                              className={`flex w-full min-w-0 items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 transition-colors ${
                                serviceActive
                                  ? "border border-border bg-white shadow-subtle"
                                  : "hover:bg-white/90"
                              }`}
                            >
                              <span className="min-w-0 flex-1">
                                <span
                                  className={`block text-sm font-semibold ${
                                    serviceActive ? "text-accent" : "text-primary"
                                  }`}
                                >
                                  {service.label}
                                </span>
                                <span className="mt-0.5 block text-xs leading-[1.35] text-secondary">
                                  {service.text}
                                </span>
                              </span>
                              <ChevronRight
                                size={14}
                                aria-hidden="true"
                                className={serviceActive ? "shrink-0 text-accent" : "shrink-0 text-muted"}
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                aria-current={isActive ? "page" : undefined}
                className="flex min-h-[52px] items-center justify-between gap-3 px-2 py-2.5 transition-colors hover:bg-bg-alt/60"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-medium text-muted tabular-nums">
                    {indexLabel}
                  </span>
                  <span
                    className={`font-serif text-[22px] font-medium tracking-[-0.015em] ${
                      isActive ? "text-accent" : "text-primary"
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
                <ChevronRight
                  size={15}
                  aria-hidden="true"
                  className={isActive ? "text-accent" : "text-muted"}
                />
              </Link>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <Button href="/#contact" onClick={closeDrawer} className="w-full">
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
            <a
              href={`mailto:${site.email}`}
              onClick={closeDrawer}
              className="flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full border border-border bg-white px-4 text-xs font-medium text-primary transition-colors hover:border-border-strong"
            >
              <Mail size={14} aria-hidden="true" className="shrink-0 text-accent" />
              <span className="break-all">{site.email}</span>
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeDrawer}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border bg-white px-4 text-xs font-semibold text-primary transition-colors hover:border-green hover:text-green"
            >
              <MessageCircle size={14} aria-hidden="true" className="text-green" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </nav>
    </div>
  ) : null;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white text-primary transition-colors hover:border-border-strong hover:bg-bg-alt focus-visible:border-accent"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {mounted && panel ? createPortal(panel, document.body) : null}
    </div>
  );
}
