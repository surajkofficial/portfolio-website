import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroImpactDial } from "@/components/home/HeroImpactDial";
import site from "@/data/site.json";

export function Hero() {
  return (
    <section
      className="site-container grid items-center gap-10 pb-14 pt-10 md:pb-20 md:pt-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16 lg:py-12"
      aria-labelledby="hero-title"
    >
      <div className="hero-enter">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-secondary shadow-soft">
          <span className="h-2 w-2 rounded-full bg-green" aria-hidden="true" />
          Open for full-time · freelance · relocation
        </div>

        <h1
          id="hero-title"
          className="heading-display mt-7 max-w-3xl text-[46px] text-primary sm:text-[64px] lg:text-[74px] xl:text-[84px]"
        >
          Freelance{" "}
          <span className="italic text-accent">SEO Expert</span>{" "}
          in Delhi
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">
          I&apos;m <strong className="font-semibold text-primary">Suraj Kumar Chandravanshi</strong>. I design technical SEO systems, performance Google &amp; Meta campaigns, AI-search visibility (GEO), and high-retention AI videos that compound revenue — built for India, Germany, Australia, and the UAE.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="/#contact">
            Work with me <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button href="/#work" variant="secondary">
            Explore case studies
          </Button>
          <Button href={site.cv} variant="ghost">
            <Download size={15} aria-hidden="true" /> Download CV
          </Button>
        </div>

        <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-7">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted sm:text-[11px]">Experience</dt>
            <dd className="mt-1 font-serif text-2xl font-normal text-primary tabular-nums sm:text-3xl">4+ yrs</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted sm:text-[11px]">Brands scaled</dt>
            <dd className="mt-1 font-serif text-2xl font-normal text-primary tabular-nums sm:text-3xl">10+</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted sm:text-[11px]">Peak AI Short</dt>
            <dd className="mt-1 font-serif text-2xl font-normal text-accent tabular-nums sm:text-3xl">244K+</dd>
          </div>
        </dl>
      </div>

      <div className="hero-enter hero-visual-scene mx-auto w-full max-w-[390px] lg:mx-0 lg:ml-auto lg:max-w-[430px]" style={{ animationDelay: "120ms" }}>
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <figure className="hero-portrait-card overflow-hidden rounded-[24px] border border-white/80 bg-white p-2.5">
          <div className="relative overflow-hidden rounded-[16px] bg-bg-alt">
            <Image
              src="/assets/surajjkofficial-png.png"
              alt="Suraj Kumar Chandravanshi, freelance SEO expert in Delhi helping brands grow in India, Germany, UAE, and Australia"
              width={760}
              height={920}
              priority
              sizes="(min-width: 1024px) 430px, (min-width: 640px) 390px, 92vw"
              className="aspect-[4/3.6] w-full object-cover object-[center_18%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111110]/45 to-transparent" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 rounded-full bg-[#111110]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#f9f8f3] backdrop-blur-sm">
              Delhi · Remote Worldwide
            </span>
          </div>
        </figure>
        <div className="hero-floating-note" aria-hidden="true">
          <span className="hero-floating-note__mark">↗</span>
          <span>
            <span className="hero-floating-note__eyebrow">Growth, measured</span>
            <span className="hero-floating-note__title">SEO · Paid · AI</span>
          </span>
        </div>
        <div className="hero-impact-card">
          <HeroImpactDial />
        </div>
      </div>
    </section>
  );
}
