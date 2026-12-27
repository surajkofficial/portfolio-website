"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

type NavItem = { label: string; href: string };
type ServiceItem = { label: string; href: string; text: string };

type MobileNavDrawerProps = {
  navItems: readonly NavItem[];
  services: readonly ServiceItem[];
};

export function MobileNavDrawer({ navItems, services }: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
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

  const panel = open ? (
    <div
      id="mobile-nav-panel"
      className="fixed inset-x-0 bottom-0 top-[72px] z-[60] overflow-y-auto overscroll-contain border-t border-border bg-bg pb-[calc(2rem+env(safe-area-inset-bottom))]"
    >
      <nav className="site-container flex flex-col py-6" aria-label="Mobile navigation">
        <div className="flex flex-col border-b border-border pb-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3.5 font-serif text-2xl font-medium text-primary transition-colors hover:bg-bg-alt"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="py-6">
          <p className="px-3 text-xs font-semibold text-muted">Services</p>
          <div className="mt-3 grid gap-2">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 transition-colors hover:bg-bg-alt"
              >
                <span className="block text-sm font-semibold text-primary">{service.label}</span>
                <span className="mt-0.5 block text-xs leading-5 text-secondary">{service.text}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="px-3 pt-2">
          <Button href="/#contact" onClick={() => setOpen(false)} className="w-full">
            Start a conversation
          </Button>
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
        className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white text-primary transition-colors hover:border-border-strong hover:bg-bg-alt"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {mounted && panel ? createPortal(panel, document.body) : null}
    </div>
  );
}
