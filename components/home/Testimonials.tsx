import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

const testimonials = [
  ["RK", "Rahul K.", "Founder, E-Commerce Brand · Delhi", "Suraj completely transformed our organic presence. In less than 6 months, we went from zero visibility to ranking for over 40 keywords in our category. His SEO knowledge is deep but he explains it in plain business terms.", "bg-blue"],
  ["PM", "Priya M.", "Marketing Head, B2B Software Company", "He brought our Google Ads CPA down significantly while actually increasing lead quality. What impressed me most was how well he understood the business context — not just the platform mechanics.", "bg-green"],
  ["AS", "Arjun S.", "CEO, D2C Lifestyle Brand", "Consistent, professional, and always data-driven. Suraj managed our social media and content calendar for a year — engagement grew every single month. I'd recommend him to any growth-stage brand.", "bg-purple"]
] as const;

export function Testimonials() {
  return (
    <section className="section-padding site-container" aria-labelledby="testimonials-title">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="label">What Clients Say</p>
        <h2 id="testimonials-title" className="heading-section mt-3 text-4xl md:text-5xl">Trusted by brands across industries.</h2>
        <p className="mt-4 text-lg text-secondary">Real feedback from people I&apos;ve worked with directly.</p>
      </Reveal>
      <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {testimonials.map(([initials, name, title, quote, color], index) => (
          <Reveal key={name} className="min-w-[82vw] snap-center lg:min-w-0" delay={index * 0.04}>
            <figure className="card h-full p-7">
              <div className="text-lg tracking-[0.12em] text-yellow">★★★★★</div>
              <blockquote className="mt-5 text-secondary">&quot;{quote}&quot;</blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-5">
                <span className={`grid h-11 w-11 place-items-center rounded-full ${color} text-sm font-black text-white`}>{initials}</span>
                <span>
                  <strong className="block">{name}</strong>
                  <span className="text-sm text-secondary">{title}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <a href={site.linkedin} className="inline-flex items-center gap-2 font-bold text-blue">View LinkedIn Recommendations <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}
