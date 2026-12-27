import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

export function Hero() {
  return (
    <section
      className="site-container grid items-center gap-12 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20"
      aria-labelledby="hero-title"
    >
      <Reveal>
        <p className="text-sm font-medium text-secondary">
          Delhi, India · Available worldwide · 4+ years experience
        </p>
        <h1
          id="hero-title"
          className="heading-display mt-5 max-w-2xl text-[42px] text-primary sm:text-[56px] lg:text-[66px] xl:text-[72px]"
        >
          Freelance SEO Expert in Delhi
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">
          I&apos;m Suraj Kumar Chandravanshi. I build technical SEO, Google Ads, Meta campaigns, and AI-search-ready content systems that drive measurable revenue — not vanity metrics. Working with brands across India, Germany, Australia, and the UAE.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="/#contact">
            Work with me <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button href="/#work" variant="secondary">
            View case studies
          </Button>
          <Button href={site.cv} variant="ghost">
            <Download size={15} aria-hidden="true" /> Download CV
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-xs font-medium text-muted sm:text-sm">
          <span>10+ brands scaled</span>
          <span>B2B &amp; B2C</span>
          <span>SEO, Paid Media &amp; GEO</span>
          <a
            href={site.featuredVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-hover transition-colors hover:text-primary"
          >
            244K+ AI Short views ↗
          </a>
        </div>
      </Reveal>

      <Reveal className="mx-auto w-full max-w-[380px] lg:mx-0 lg:ml-auto lg:max-w-[430px]" delay={0.08}>
        <figure className="overflow-hidden rounded-[22px] border border-border bg-white p-2.5 shadow-card">
          <div className="overflow-hidden rounded-[14px] bg-bg-alt">
            <Image
              src="/assets/surajjkofficial-png.png"
              alt="Suraj Kumar Chandravanshi, freelance SEO expert in Delhi helping brands grow in India, Germany, UAE, and Australia"
              width={760}
              height={920}
              priority
              sizes="(min-width: 1024px) 430px, (min-width: 640px) 380px, 92vw"
              className="aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          </div>
          <figcaption className="flex items-center justify-between gap-4 px-2.5 pb-2 pt-3.5">
            <div>
              <p className="text-xs font-medium text-muted">Featured outcome</p>
              <p className="mt-0.5 text-sm font-semibold text-primary">
                <span className="text-green tabular-nums">+340%</span> organic traffic growth
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-green-soft px-2.5 py-1 text-xs font-semibold text-green">
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
              Open to work
            </span>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
