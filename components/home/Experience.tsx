import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

const roles = [
  [
    "Oct 2020 – Jan 2024",
    "SEO Executive & Social Media Manager",
    "AT Digital Work Agency · Delhi, India",
    "Managed end-to-end SEO campaigns, Google Ads, and social media strategies for multiple B2B and B2C clients simultaneously. Delivered monthly performance reports, optimised landing pages, and built link acquisition systems that drove consistent organic growth across diverse industries.",
    ["SEO", "Google Ads", "Meta Ads", "Reporting", "Client Management"]
  ],
  [
    "2021 – 2023",
    "Co-Founder & Digital Marketing Lead",
    "Independent Venture · Delhi, India",
    "Co-founded an independent digital marketing consultancy focused on SEO and paid advertising for SMBs. Responsible for client acquisition, strategy development, and full delivery across search, social, and content.",
    ["Business Development", "Strategy", "SEO", "Paid Ads", "SMB Consulting"]
  ],
  [
    "Present",
    "Freelance SEO & Digital Marketing Consultant",
    "Independent · Remote · Delhi",
    "Working with select brands on technical SEO, GEO / AI search visibility, Google Ads, and content strategy. Actively open to full-time roles in Germany, Australia, or the UAE while preparing for IELTS and German (A1).",
    ["Open to Relocate", "Full-time & Freelance", "IELTS Prep", "German A1"]
  ]
] as const;

export function Experience() {
  return (
    <section id="experience" className="section-padding site-container" aria-labelledby="experience-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal className="max-w-2xl">
          <p className="label">Experience</p>
          <h2 id="experience-title" className="heading-section mt-3 text-[34px] text-primary sm:text-4xl md:text-[46px]">
            4+ years of hands-on growth work
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            Agency delivery, founder ownership, and independent consulting — focused on measurable outcomes.
          </p>
        </Reveal>
        <Button href={site.cv} variant="secondary" className="w-fit">
          <Download size={15} aria-hidden="true" /> Download CV
        </Button>
      </div>

      <div className="relative mt-12 divide-y divide-border border-y border-border">
        {roles.map(([date, title, company, description, skills], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <article className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-10 md:py-10">
              <div>
                <p className="text-sm font-semibold text-accent-hover tabular-nums">{date}</p>
                <p className="mt-1 text-xs font-medium text-muted">{company}</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium tracking-[-0.015em] text-primary sm:text-[28px]">
                  {title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary sm:text-base">{description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
