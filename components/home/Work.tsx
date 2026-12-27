"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CategoryChip } from "@/components/ui/CategoryChip";

const seoMonths = [
  { label: "M1", height: 24, index: 100, growth: "Baseline", focus: "Full technical SEO audit, crawl cleanup, canonical fixes." },
  { label: "M2", height: 36, index: 158, growth: "+58%", focus: "Keyword-to-page intent mapping & priority collection pages." },
  { label: "M3", height: 52, index: 224, growth: "+124%", focus: "On-page depth, structured headings, and internal link hubs." },
  { label: "M4", height: 69, index: 302, growth: "+202%", focus: "Supporting topical cluster content & digital PR outreach." },
  { label: "M5", height: 84, index: 374, growth: "+274%", focus: "CRO polish, product snippet improvements, link velocity." },
  { label: "M6", height: 100, index: 440, growth: "+340%", focus: "Top 3 rankings across 14 commercial keywords (+280% revenue)." }
];

const cpaModes = {
  before: {
    label: "Before Restructuring",
    cpa: "₹3,200",
    barPct: 100,
    roas: "1.9×",
    leads: "Baseline",
    note: "Broad-match leak, generic ad copy, missing negative keywords across ₹80,000/month spend."
  },
  after: {
    label: "After Restructuring",
    cpa: "₹1,984",
    barPct: 62,
    roas: "4.2×",
    leads: "2.4× qualified",
    note: "Exact/phrase architecture, buyer-language copy, rebuilt negative lists, tighter landing page match."
  }
} as const;

export function Work() {
  const [selectedMonth, setSelectedMonth] = useState(5);
  const [cpaMode, setCpaMode] = useState<"before" | "after">("after");
  const month = seoMonths[selectedMonth];
  const cpa = cpaModes[cpaMode];

  return (
    <section id="work" className="section-padding site-container" aria-labelledby="work-title">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="label">01 / Selected work</p>
          <h2 id="work-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[56px]">
            Interactive <span className="italic">case study</span> lab
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-secondary">
          Click any month or toggle Before/After to inspect how each campaign actually moved.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8">
        {/* Case Study 1 — Interactive SEO Growth Curve */}
        <Reveal className="card grid overflow-hidden lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col justify-between p-6 sm:p-8 md:p-11">
            <div>
              <CategoryChip category="SEO Journey" />
              <h3 className="mt-5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-primary sm:text-4xl">
                Page 3 to Page 1 in 90 days — e-commerce brand
              </h3>
              <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
                A Delhi-based e-commerce store was buried on page 3 for its highest-intent category terms. Technical cleanup, search-intent architecture, and compounding internal links unlocked page-one revenue.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ["+340%", "Organic traffic"],
                  ["Top 3", "For 14 keywords"],
                  ["+280%", "Organic revenue"]
                ].map(([metric, note]) => (
                  <div key={note} className="rounded-2xl border border-border bg-bg p-4">
                    <span className="block font-serif text-2xl font-normal text-primary tabular-nums sm:text-3xl">{metric}</span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.05em] text-muted">{note}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/growth-logs/seo-ranking-case-study"
              className="mt-9 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
            >
              Read full SEO breakdown <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between border-t border-border bg-green-soft/65 p-6 sm:p-10 lg:border-l lg:border-t-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-green">
                  Organic visibility index
                </p>
                <p className="mt-1 font-serif text-4xl font-normal text-primary tabular-nums">
                  {month.index}{" "}
                  <span className="text-lg italic text-green">({month.growth})</span>
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-medium text-green shadow-soft">
                Month {selectedMonth + 1} / 6
              </span>
            </div>

            <div className="mt-8">
              <div className="flex h-44 items-end gap-2.5 sm:gap-3.5" role="group" aria-label="Select campaign month">
                {seoMonths.map((item, idx) => {
                  const isActive = idx === selectedMonth;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setSelectedMonth(idx)}
                      aria-pressed={isActive}
                      aria-label={`${item.label}: visibility index ${item.index}`}
                      className={`group flex h-full flex-1 flex-col justify-end rounded-t-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
                    >
                      <span
                        className={`block w-full rounded-t-xl transition-all duration-300 ${
                          isActive
                            ? "bg-green shadow-card"
                            : "bg-green/30 group-hover:bg-green/60"
                        }`}
                        style={{ height: `${item.height}%` }}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="mt-2.5 flex gap-2.5 sm:gap-3.5">
                {seoMonths.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedMonth(idx)}
                    className={`flex-1 text-center font-mono text-xs tabular-nums transition-colors ${
                      idx === selectedMonth ? "font-semibold text-primary" : "text-muted hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-6 rounded-xl border border-green/15 bg-white/80 px-4 py-3 text-xs leading-5 text-primary">
              <strong className="font-semibold text-green">{month.label} focus:</strong> {month.focus}
            </p>
          </div>
        </Reveal>

        {/* Case Study 2 — Interactive Before / After CPA Switcher */}
        <Reveal className="card grid overflow-hidden lg:grid-cols-[1.02fr_0.98fr]" delay={0.05}>
          <div className="flex flex-col justify-between p-6 sm:p-8 md:p-11">
            <div>
              <CategoryChip category="AI Workflows" />
              <h3 className="mt-5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-primary sm:text-4xl">
                CPA dropped 38% without cutting budget — B2B SaaS
              </h3>
              <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
                Spending ₹80,000/month on Google Ads with a ₹3,200 CPL and noisy leads. By restructuring match types, rebuilding negative keywords, and sharpening buyer-language ad copy, efficiency transformed fast.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ["−38%", "Cost per lead"],
                  ["2.4×", "Qualified leads"],
                  ["4.2×", "ROAS achieved"]
                ].map(([metric, note]) => (
                  <div key={note} className="rounded-2xl border border-border bg-bg p-4">
                    <span className="block font-serif text-2xl font-normal text-primary tabular-nums sm:text-3xl">{metric}</span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.05em] text-muted">{note}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/services/google-ads-management-india"
              className="mt-9 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
            >
              Explore Google Ads system <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between border-t border-border bg-accent-soft/65 p-6 sm:p-10 lg:border-l lg:border-t-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent-hover">
                Interactive audit view
              </p>
              <div className="inline-flex rounded-full bg-white p-1 shadow-soft" role="tablist" aria-label="Before and after CPA comparison">
                {(["before", "after"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={cpaMode === mode}
                    onClick={() => setCpaMode(mode)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition-colors ${
                      cpaMode === mode
                        ? "bg-[#111110] text-[#f9f8f3]"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs font-medium text-secondary">{cpa.label}</p>
              <p className="mt-1 font-serif text-5xl font-normal tracking-[-0.03em] text-primary tabular-nums">
                {cpa.cpa}
                <span className="ml-2 font-mono text-xs uppercase tracking-[0.04em] text-muted">/ lead</span>
              </p>

              <div className="mt-6 grid gap-3">
                <div>
                  <div className="mb-1.5 flex justify-between font-mono text-[11px] text-secondary">
                    <span>CPL vs. starting baseline</span>
                    <span className="tabular-nums">{cpa.barPct}%</span>
                  </div>
                  <div className="h-8 overflow-hidden rounded-full bg-white/80 p-1">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-out ${
                        cpaMode === "after" ? "bg-green" : "bg-accent"
                      }`}
                      style={{ width: `${cpa.barPct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/85 p-3.5">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.05em] text-muted">ROAS</span>
                    <span className="mt-1 block font-serif text-2xl text-primary tabular-nums">{cpa.roas}</span>
                  </div>
                  <div className="rounded-xl bg-white/85 p-3.5">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.05em] text-muted">Lead volume</span>
                    <span className="mt-1 block font-serif text-2xl text-primary tabular-nums">{cpa.leads}</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 rounded-xl border border-accent/15 bg-white/80 px-4 py-3 text-xs leading-5 text-primary">
              {cpa.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
