import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function AboutHero() {
  return (
    <section className="border-b border-border bg-bg-alt/60 py-14 md:py-20" aria-labelledby="about-title">
      <div className="site-container grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <Reveal>
          <p className="label">About</p>
          <h1 id="about-title" className="heading-display mt-3 text-4xl sm:text-5xl md:text-6xl">
            Suraj Kumar Chandravanshi
          </h1>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            SEO, Paid Media &amp; AI Growth Specialist · Delhi, India
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Open to relocate", "4+ years experience", "B2B & B2C", "Germany · Australia · UAE"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-secondary"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-soft px-3.5 py-1.5 text-xs font-semibold text-green">
            <span className="h-2 w-2 rounded-full bg-green" aria-hidden="true" /> Available for work
          </p>
        </Reveal>
        <Reveal delay={0.08} className="mx-auto w-full max-w-[360px] lg:mx-0 lg:ml-auto">
          <div className="overflow-hidden rounded-[22px] border border-border bg-white p-2.5 shadow-card">
            <Image
              src="/assets/surajjkofficial-png.png"
              alt="Suraj Kumar Chandravanshi profile photo"
              width={520}
              height={660}
              priority
              className="aspect-[4/5] w-full rounded-[14px] object-cover object-[center_18%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
