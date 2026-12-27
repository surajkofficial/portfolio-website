"use client";

import { useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";

const lenses = {
  seo: {
    tab: "Classic SEO",
    headline: "Crawlable architecture built for commercial intent",
    points: [
      "Technical crawl, indexation, canonical & Core Web Vitals cleanup",
      "Keyword-to-page intent mapping so blogs never cannibalize services",
      "Descriptive internal links connecting hubs, proofs & case studies"
    ]
  },
  geo: {
    tab: "AI Search / GEO",
    headline: "Extractable facts built for ChatGPT, Perplexity & AI Overviews",
    points: [
      "Server-rendered HTML with direct 40–60 word citable answers up top",
      "Aligned Person, Organization, Service & VideoObject JSON-LD",
      "Consistent off-site entity presence across LinkedIn, YouTube & X"
    ]
  },
  cro: {
    tab: "Conversion / CRO",
    headline: "Traffic structured to turn readers into booked inquiries",
    points: [
      "Clear value proposition & proof above the fold on mobile and desktop",
      "Frictionless contact, WhatsApp, and copy-email conversion actions",
      "GA4 event tracking tying every lead back to channel and landing page"
    ]
  }
} as const;

type LensKey = keyof typeof lenses;
const lensKeys = Object.keys(lenses) as LensKey[];

export function AuditLensCard() {
  const [active, setActive] = useState<LensKey>("geo");
  const current = lenses[active];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextIdx = event.key === "ArrowRight" ? (idx + 1) % lensKeys.length : (idx - 1 + lensKeys.length) % lensKeys.length;
    setActive(lensKeys[nextIdx]);
    document.getElementById(`lens-tab-${lensKeys[nextIdx]}`)?.focus();
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#262522] bg-[#111110] p-7 text-[#f9f8f3] shadow-card-hover sm:p-9">
      <div>
        <div className="flex flex-wrap gap-1.5 rounded-full bg-[#f9f8f3]/10 p-1" role="tablist" aria-label="Growth audit lens">
          {lensKeys.map((key, idx) => {
            const isSelected = active === key;
            return (
              <button
                key={key}
                id={`lens-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`lens-panel-${key}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActive(key)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
                className={`flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-accent text-[#f9f8f3]"
                    : "text-[#f9f8f3]/75 hover:text-[#f9f8f3]"
                }`}
              >
                {lenses[key].tab}
              </button>
            );
          })}
        </div>

        <div
          key={active}
          id={`lens-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`lens-tab-${active}`}
          className="panel-fade mt-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#f2a082]">
            Audit lens · {current.tab}
          </p>
          <h3 className="mt-3 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[#f9f8f3]">
            {current.headline}
          </h3>
          <ul className="mt-6 space-y-3 text-sm leading-6 text-[#f9f8f3]/80">
            {current.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check size={16} className="mt-1 shrink-0 text-[#f2a082]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-8 border-t border-[#f9f8f3]/12 pt-5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#f9f8f3]/55">
        One integrated framework · Zero fluff
      </p>
    </div>
  );
}
