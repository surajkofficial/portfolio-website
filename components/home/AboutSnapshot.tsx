import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BarChart2, GraduationCap, Plane } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const props = [
  [GraduationCap, "Certified & studying", "Preparing for IELTS and learning German (A1) to support international collaboration and relocation."],
  [Plane, "Open to relocation", "Exploring roles in Germany, Australia, and the UAE, and partnering remotely with global brands."],
  [BarChart2, "Data over opinions", "Every recommendation is backed by numbers — reported clearly, honestly, and without vanity metrics."]
] as const;

export function AboutSnapshot() {
  return (
    <section className="section-padding border-y border-border bg-bg-alt/60" aria-labelledby="about-snapshot-title">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[360px] lg:mx-0 lg:max-w-none">
          <div className="overflow-hidden rounded-[22px] border border-border bg-white p-2.5 shadow-card">
            <Image
              src="/assets/surajjkofficial-png.png"
              alt="Suraj Kumar Chandravanshi in formal portrait"
              width={640}
              height={820}
              className="aspect-[4/5] w-full rounded-[14px] object-cover object-[center_18%]"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="label">About</p>
          <h2 id="about-snapshot-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[52px]">
            The strategist <span className="italic">behind the work</span>
          </h2>
          <div className="mt-5 grid gap-4 text-base leading-7 text-secondary sm:text-lg sm:leading-8">
            <p>
              I&apos;m Suraj Kumar Chandravanshi — a Delhi-based SEO and digital marketing specialist with 4+ years building organic and paid growth systems for B2B and B2C brands. My work sits where strategy, data, and execution meet.
            </p>
            <p>
              I&apos;ve managed growth across 10+ client websites simultaneously — from technical SEO overhauls to ROAS-focused paid campaigns. I don&apos;t hand off slides; I own outcomes end to end.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {props.map(([Icon, title, text]) => (
              <div key={title} className="card-subtle p-5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <strong className="mt-4 block text-sm font-semibold text-primary">{title}</strong>
                <p className="mt-1.5 text-xs leading-5 text-secondary">{text}</p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
          >
            Read full background <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
