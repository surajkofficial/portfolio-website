import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

const testimonials = [
  [
    "RK",
    "Rahul K.",
    "Founder, E-Commerce Brand · Delhi",
    "Suraj completely transformed our organic presence. In less than 6 months, we went from zero visibility to ranking for over 40 keywords in our category. His SEO knowledge is deep but he explains it in plain business terms.",
    "bg-[#141413] text-[#faf9f5]"
  ],
  [
    "PM",
    "Priya M.",
    "Marketing Head, B2B Software Company",
    "He brought our Google Ads CPA down significantly while actually increasing lead quality. What impressed me most was how well he understood the business context — not just the platform mechanics.",
    "bg-green text-[#faf9f5]"
  ],
  [
    "AS",
    "Arjun S.",
    "CEO, D2C Lifestyle Brand",
    "Consistent, professional, and always data-driven. Suraj managed our social media and content calendar for a year — engagement grew every single month. I'd recommend him to any growth-stage brand.",
    "bg-accent text-[#faf9f5]"
  ]
] as const;

export function Testimonials() {
  return (
    <section className="section-padding site-container" aria-labelledby="testimonials-title">
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="label">Client feedback</p>
          <h2 id="testimonials-title" className="heading-section mt-3 text-[34px] text-primary sm:text-4xl md:text-[46px]">
            Trusted by brands across industries
          </h2>
        </div>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-hover transition-colors hover:text-primary"
        >
          LinkedIn recommendations <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </Reveal>

      <div className="hide-scrollbar mt-12 flex snap-x gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
        {testimonials.map(([initials, name, title, quote, avatarClass], index) => (
          <Reveal key={name} className="min-w-[85vw] snap-center sm:min-w-[420px] lg:min-w-0" delay={index * 0.04}>
            <figure className="card flex h-full flex-col justify-between p-7">
              <blockquote className="font-serif text-lg leading-relaxed text-primary">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3.5 border-t border-border pt-5">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${avatarClass}`}>
                  {initials}
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-sm font-semibold text-primary">{name}</strong>
                  <span className="block truncate text-xs text-secondary">{title}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
