import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function AboutHero() {
  return (
    <section className="bg-bg-alt py-20" aria-labelledby="about-title">
      <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_420px]">
        <Reveal>
          <p className="label">About</p>
          <h1 id="about-title" className="heading-display mt-3 text-5xl md:text-6xl">Suraj Kumar Chandravanshi</h1>
          <p className="mt-5 text-xl text-secondary">SEO & Digital Marketing Specialist · Delhi, India</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Open to Relocate", "4+ Years Experience", "B2B & B2C", "Germany · Australia · UAE"].map((item) => (
              <span key={item} className="rounded-full border border-border bg-white px-3 py-1 text-sm font-bold text-secondary">{item}</span>
            ))}
          </div>
          <p className="mt-6 inline-flex items-center gap-2 font-bold text-green">
            <span className="h-3 w-3 rounded-full bg-green" /> Available Now
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Image src="/assets/surajjkofficial-png.png" alt="Suraj Kumar Chandravanshi profile photo" width={520} height={660} priority className="mx-auto aspect-[4/5] max-w-sm rounded-2xl object-cover object-[center_18%] shadow-card" />
        </Reveal>
      </div>
    </section>
  );
}
