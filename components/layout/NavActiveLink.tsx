"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavActiveLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function NavActiveLink({ href, children, className = "" }: NavActiveLinkProps) {
  const pathname = usePathname();
  const isRouteLink = href.startsWith("/") && !href.startsWith("/#");
  const isActive = isRouteLink && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`rounded-full px-3.5 py-2 transition-colors ${
        isActive
          ? "bg-bg-alt text-primary font-semibold"
          : "text-secondary hover:bg-bg-alt hover:text-primary"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
