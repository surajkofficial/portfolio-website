"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ModeKey = "seo" | "ads" | "video";

const modes: Record<
  ModeKey,
  {
    tab: string;
    metric: string;
    unit: string;
    label: string;
    note: string;
    href: string;
    cta: string;
    external?: boolean;
    sparkPath: string;
    color: string;
    dotBg: string;
  }
> = {
  seo: {
    tab: "SEO Traffic",
    metric: "+340%",
    unit: "90 days",
    label: "E-commerce organic growth",
    note: "Page 3 to #1–3 for 14 commercial keywords with technical cleanup and intent architecture.",
    href: "/growth-logs/seo-ranking-case-study",
    cta: "Read case study",
    sparkPath: "M2 28 L22 24 L42 19 L62 14 L82 8 L106 3",
    color: "#1b5142",
    dotBg: "bg-green"
  },
  ads: {
    tab: "Paid Ads CPA",
    metric: "−38%",
    unit: "4.2× ROAS",
    label: "B2B Google Ads restructuring",
    note: "CPL dropped from ₹3,200 to ₹1,984 without cutting ₹80K/mo budget — 2.4× qualified leads.",
    href: "/services/google-ads-management-india",
    cta: "Explore Google Ads",
    sparkPath: "M2 4 L22 8 L42 12 L62 18 L82 23 L106 27",
    color: "#b83f1d",
    dotBg: "bg-accent"
  },
  video: {
    tab: "AI Video",
    metric: "244K+",
    unit: "views",
    label: "Viral YouTube Short · @Wrldfact",
    note: "AI-edited and AI-directed storytelling engineered for scroll-stopping retention.",
    href: "https://youtube.com/shorts/yzJ78A0MM6Y",
    cta: "Watch Short",
    external: true,
    sparkPath: "M2 28 L24 27 L44 24 L64 16 L84 7 L106 2",
    color: "#b83f1d",
    dotBg: "bg-accent"
  }
};

const keys: ModeKey[] = ["seo", "ads", "video"];

export function HeroImpactDial() {
  const [active, setActive] = useState<ModeKey>("seo");
  const current = modes[active];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextIdx = event.key === "ArrowRight" ? (idx + 1) % keys.length : (idx - 1 + keys.length) % keys.length;
    setActive(keys[nextIdx]);
    document.getElementById(`hero-tab-${keys[nextIdx]}`)?.focus();
  }

  return (
    <div className="mt-3 rounded-2xl border border-border bg-white p-4 shadow-soft">
      <div className="flex flex-wrap gap-1.5 rounded-full bg-bg p-1" role="tablist" aria-label="Proof metrics">
        {keys.map((key, idx) => {
          const isSelected = active === key;
          return (
            <button
              key={key}
              id={`hero-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`hero-panel-${key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(key)}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
              className={`flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? "bg-[#111110] text-[#f9f8f3] shadow-soft"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {modes[key].tab}
            </button>
          );
        })}
      </div>

      <div
        key={active}
        id={`hero-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`hero-tab-${active}`}
        className="panel-fade mt-4"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl font-normal leading-none tracking-[-0.03em] text-primary tabular-nums">
                {current.metric}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted">
                {current.unit}
              </span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-primary">{current.label}</p>
          </div>
          <svg viewBox="0 0 110 32" className="h-8 w-24 shrink-0" fill="none" aria-hidden="true">
            <path
              d={current.sparkPath}
              stroke={current.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="mt-2.5 text-xs leading-5 text-secondary">{current.note}</p>

        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${current.dotBg}`} aria-hidden="true" />
            Verified result
          </span>
          {current.external ? (
            <a
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-hover transition-colors hover:text-primary"
            >
              {current.cta} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={current.href}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-hover transition-colors hover:text-primary"
            >
              {current.cta} <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
