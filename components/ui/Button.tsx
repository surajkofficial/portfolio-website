import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "accent" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-[#141413] text-[#faf9f5] border border-[#141413] hover:bg-[#2b2a27] hover:border-[#2b2a27] shadow-soft",
  accent:
    "bg-accent text-[#faf9f5] border border-accent hover:bg-accent-hover hover:border-accent-hover shadow-soft",
  secondary:
    "bg-white text-[#141413] border border-border-strong hover:border-[#141413] hover:bg-bg-alt",
  ghost:
    "bg-transparent text-secondary border border-transparent hover:text-primary hover:bg-bg-alt"
};

export function Button({ href, children, variant = "primary", className = "", ...props }: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${variants[variant]} ${className}`;
  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  if (isExternal) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
