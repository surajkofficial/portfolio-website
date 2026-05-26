import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

export function Hero() {
  const words = ["Digital", "Growth", "Built", "With"];

  return (
    <section className="site-container grid min-h-[calc(100svh-64px)] items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20" aria-labelledby="hero-title">
      <Reveal>
        <div className="inline-flex rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-secondary shadow-sm">
          Delhi · Open to Relocate · 4+ Years
        </div>
        <h1 id="hero-title" className="heading-display mt-7 max-w-3xl text-[44px] text-primary sm:text-6xl lg:text-7xl xl:text-[80px]">
          <span className="block">
            {words.slice(0, 2).map((word) => (
              <span key={word} className="mr-4 inline-block">{word}</span>
            ))}
          </span>
          <span className="block">
            {words.slice(2).map((word) => (
              <span key={word} className="mr-4 inline-block">{word}</span>
            ))}
          </span>
          <span className="block"> <em className="not-italic text-blue">Clarity</em> &amp; Strategy.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-secondary">
          SEO, Google Ads, Meta campaigns, and content systems — built for brands that want measurable growth, not marketing noise. Based in Delhi. Available worldwide.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="/#contact">Work With Me <ArrowRight size={16} /></Button>
          <Button href="/#work" variant="secondary">View Case Studies</Button>
          <Button href={site.cv} variant="ghost">Download CV <Download size={16} /></Button>
        </div>
        <p className="mt-7 text-sm font-semibold text-secondary">
          10+ Brands Scaled · B2B &amp; B2C · Germany · Australia · UAE
        </p>
      </Reveal>

      <Reveal className="relative mx-auto w-full max-w-[420px] lg:max-w-[470px]" delay={0.1}>
        <div className="absolute -right-8 top-10 h-48 w-48 rounded-full bg-[#e8f0fe] blur-3xl" aria-hidden="true" />
        <div className="relative rounded-2xl bg-white p-3 shadow-card">
          <Image
            src="/assets/surajjkofficial-png.png"
            alt="Suraj Kumar Chandravanshi, freelance SEO expert in Delhi helping brands grow in India, Germany, UAE, and Australia"
            width={760}
            height={920}
            priority
            sizes="(min-width: 1024px) 470px, (min-width: 640px) 420px, 92vw"
            className="aspect-[4/5] rounded-2xl object-cover object-[center_18%]"
          />
        </div>
        <div className="card absolute -left-2 top-3 w-52 p-4 sm:-left-14 sm:top-6">
          <p className="text-xs font-semibold text-secondary">Organic Traffic</p>
          <strong className="mt-1 block text-3xl font-black text-green">+340%</strong>
          <p className="mt-1 text-xs text-secondary">12-month growth · E-commerce</p>
        </div>
        <div className="card absolute -right-2 bottom-8 w-64 p-4 sm:-right-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green" />
            </span>
            Availability
          </div>
          <strong className="mt-1 block text-lg leading-tight">Open to Opportunities</strong>
          <p className="text-xs text-secondary">Full-time · Freelance · Remote</p>
        </div>
      </Reveal>
    </section>
  );
}
