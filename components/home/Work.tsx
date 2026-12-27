import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CategoryChip } from "@/components/ui/CategoryChip";

export function Work() {
  return (
    <section id="work" className="section-padding site-container" aria-labelledby="work-title">
      <Reveal className="max-w-2xl">
        <p className="label">Selected work</p>
        <h2 id="work-title" className="heading-section mt-3 text-[34px] text-primary sm:text-4xl md:text-[46px]">
          Real campaigns, real numbers
        </h2>
        <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
          Every case study represents a concrete business bottleneck across organic search or paid acquisition.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8">
        <Reveal className="card grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between p-6 sm:p-8 md:p-10">
            <div>
              <CategoryChip category="SEO Journey" />
              <h3 className="mt-5 font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-primary sm:text-3xl">
                From page 3 to page 1 in 90 days — e-commerce brand
              </h3>
              <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
                A Delhi-based e-commerce store was stuck on page 3 for its primary category keywords, missing high-intent revenue every month. I ran a technical audit, restructured site architecture, sharpened search intent, and built focused internal linking and outreach.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  ["+340%", "Organic traffic"],
                  ["Top 3", "For 14 keywords"],
                  ["+280%", "Organic revenue"]
                ].map(([metric, note]) => (
                  <div key={note} className="rounded-xl border border-border bg-bg p-3.5">
                    <span className="block font-serif text-2xl font-medium text-primary tabular-nums">{metric}</span>
                    <span className="mt-1 block text-xs font-medium text-secondary">{note}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/growth-logs/seo-ranking-case-study"
              className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
            >
              Read case study <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="flex min-h-[260px] flex-col justify-end border-t border-border bg-green-soft/60 p-6 sm:p-10 lg:border-l lg:border-t-0">
            <p className="mb-6 text-xs font-semibold text-green">Monthly organic visibility index</p>
            <div className="flex h-44 items-end gap-3 sm:gap-4" aria-hidden="true">
              {[36, 48, 62, 76, 88, 100].map((height) => (
                <div
                  key={height}
                  className="flex-1 rounded-t-lg bg-green/90"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-2.5 flex gap-3 sm:gap-4" aria-hidden="true">
              {["M1", "M2", "M3", "M4", "M5", "M6"].map((label) => (
                <span key={label} className="flex-1 text-center text-xs font-medium text-secondary tabular-nums">
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="card grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]" delay={0.05}>
          <div className="flex flex-col justify-between p-6 sm:p-8 md:p-10">
            <div>
              <CategoryChip category="AI Workflows" />
              <h3 className="mt-5 font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-primary sm:text-3xl">
                CPA dropped 38% without cutting budget — B2B service brand
              </h3>
              <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
                A B2B software services company was spending ₹80,000/month on Google Ads with a ₹3,200 CPL and weak lead quality. I restructured campaigns, tightened match types, rewrote ad copy around real buyer language, and rebuilt negative keyword lists from scratch.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  ["−38%", "Cost per acquisition"],
                  ["2.4×", "Qualified leads"],
                  ["4.2×", "ROAS achieved"]
                ].map(([metric, note]) => (
                  <div key={note} className="rounded-xl border border-border bg-bg p-3.5">
                    <span className="block font-serif text-2xl font-medium text-primary tabular-nums">{metric}</span>
                    <span className="mt-1 block text-xs font-medium text-secondary">{note}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/services/google-ads-management-india"
              className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
            >
              Explore Google Ads approach <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid min-h-[260px] place-items-center border-t border-border bg-accent-soft/65 p-6 sm:p-10 lg:border-l lg:border-t-0">
            <div className="grid w-full max-w-sm gap-6">
              <p className="text-xs font-semibold text-accent-hover">Cost per acquisition comparison</p>
              <div>
                <div className="mb-2 flex justify-between text-sm font-medium text-primary">
                  <span>Before restructuring</span>
                  <span className="tabular-nums">₹3,200</span>
                </div>
                <div className="h-7 rounded-full bg-red/15">
                  <div className="h-7 w-full rounded-full bg-accent/85" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-sm font-medium text-primary">
                  <span>After restructuring</span>
                  <span className="tabular-nums text-green">₹1,984 (−38%)</span>
                </div>
                <div className="h-7 rounded-full bg-green/15">
                  <div className="h-7 w-[62%] rounded-full bg-green" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
