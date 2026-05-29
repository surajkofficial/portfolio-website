import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CategoryChip } from "@/components/ui/CategoryChip";

export function Work() {
  return (
    <section id="work" className="section-padding site-container" aria-labelledby="work-title">
      <Reveal className="max-w-3xl">
        <p className="label">Selected Work</p>
        <h2 id="work-title" className="heading-section mt-3 text-4xl text-primary md:text-5xl">SEO & Ads Case Studies — Real Campaigns, Real Numbers</h2>
        <p className="mt-4 text-lg text-secondary">Real campaigns, real numbers. Every case study represents a brand problem I was brought in to solve.</p>
      </Reveal>

      <div className="mt-12 grid gap-8">
        <Reveal className="card grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 md:p-10">
            <CategoryChip category="SEO Journey" />
            <h3 className="mt-6 font-jakarta text-3xl font-extrabold leading-tight">From Page 3 to Page 1 in 90 Days — E-Commerce Brand</h3>
            <p className="mt-4 text-secondary">A Delhi-based e-commerce store was stuck on page 3 for their primary category keywords, losing thousands in potential revenue monthly. I conducted a full technical audit, restructured their site architecture, and built a targeted link acquisition campaign.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {["+340% Organic Traffic", "#1-3 Rankings for 14 Keywords", "+280% Organic Revenue"].map((item) => (
                <div key={item} className="rounded-xl bg-bg-alt p-4 text-sm font-bold text-primary">{item}</div>
              ))}
            </div>
            <Link href="/growth-logs/seo-ranking-case-study" className="mt-8 inline-flex items-center gap-2 font-bold text-blue">Read Case Study <ArrowRight size={16} /></Link>
          </div>
          <div className="flex min-h-[320px] items-end gap-4 bg-[#e8f0fe] p-10">
            {[36, 48, 62, 76, 88, 100].map((height, index) => (
              <div key={height} className="flex flex-1 flex-col items-center gap-3">
                <div className="w-full rounded-t-xl bg-blue" style={{ height: `${height * 2}px` }} />
                <span className="text-xs font-bold text-secondary">M{index + 1}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="card grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 md:p-10">
            <CategoryChip category="Build Logs" />
            <h3 className="mt-6 font-jakarta text-3xl font-extrabold leading-tight">CPA Dropped 38% Without Cutting Budget — B2B Service Brand</h3>
            <p className="mt-4 text-secondary">A B2B software services company was spending ₹80,000/month on Google Ads with a CPL of ₹3,200 and minimal qualification. I restructured campaigns, reworked match types, rebuilt ad copy using their best-performing customer language, and built negative keyword lists from scratch.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {["−38% Cost Per Acquisition", "+2.4x Qualified Leads", "4.2x ROAS"].map((item) => (
                <div key={item} className="rounded-xl bg-bg-alt p-4 text-sm font-bold text-primary">{item}</div>
              ))}
            </div>
            <Link href="/growth-logs" className="mt-8 inline-flex items-center gap-2 font-bold text-blue">Read Case Study <ArrowRight size={16} /></Link>
          </div>
          <div className="grid min-h-[320px] place-items-center bg-[#fce8e6] p-10">
            <div className="grid w-full max-w-sm gap-6">
              <div>
                <div className="mb-2 flex justify-between text-sm font-bold"><span>Before CPA</span><span>₹3,200</span></div>
                <div className="h-8 rounded-full bg-red/20"><div className="h-8 w-full rounded-full bg-red" /></div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-sm font-bold"><span>After CPA</span><span>−38%</span></div>
                <div className="h-8 rounded-full bg-green/20"><div className="h-8 w-[62%] rounded-full bg-green" /></div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
