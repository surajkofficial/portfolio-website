import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart2, GraduationCap, Plane } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const props = [
  [GraduationCap, "Certified & Studying", "Currently preparing for IELTS and learning German (A1) for international relocation opportunities."],
  [Plane, "Open to Relocation", "Actively exploring opportunities in Germany, Australia, and the UAE. Available for remote roles globally."],
  [BarChart2, "Data Over Opinions", "Every recommendation I make is backed by numbers. I report clearly, honestly, and without vanity metrics."]
] as const;

export function AboutSnapshot() {
  return (
    <section className="section-padding bg-bg-alt" aria-labelledby="about-snapshot-title">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <Image src="/assets/surajjkofficial-png.png" alt="Suraj Kumar Chandravanshi in formal portrait" width={640} height={820} className="mx-auto aspect-[4/5] max-w-sm rounded-2xl object-cover object-[center_18%] shadow-card" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label">About</p>
          <h2 id="about-snapshot-title" className="heading-section mt-3 text-4xl md:text-5xl">The strategist behind the work.</h2>
          <div className="mt-5 grid gap-4 text-lg leading-8 text-secondary">
            <p>I&apos;m Suraj Kumar Chandravanshi — a Delhi-based SEO and Digital Marketing Specialist with 4+ years building organic and paid growth systems for B2B and B2C brands. My work sits at the intersection of strategy, data, and execution.</p>
            <p>I&apos;ve managed digital marketing across 10+ client websites simultaneously — from technical SEO overhauls to ROAS-focused paid campaigns. I don&apos;t separate strategy from delivery: I own the outcome end to end.</p>
          </div>
          <div className="mt-8 grid gap-4">
            {props.map(([Icon, title, text]) => (
              <div key={title} className="card flex gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e8f0fe] text-blue"><Icon size={20} /></span>
                <span><strong className="block">{title}</strong><span className="text-sm text-secondary">{text}</span></span>
              </div>
            ))}
          </div>
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-blue">Full Background <ArrowRight size={16} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
