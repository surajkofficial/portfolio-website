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
    "Freelance SEO, AI Growth & Video Consultant",
    "Independent · Remote · Delhi",
    "Partnering with select brands on technical SEO, GEO / AI search visibility, Google Ads, and high-retention AI video creation (244K+ views). Actively open to full-time roles in Germany, Australia, or the UAE.",
    ["Open to Relocate", "AI Video", "GEO / AEO", "German A1"]
  ]
] as const;

export function Experience() {
  return (
    <section id="experience" className="section-padding site-container" aria-labelledby="experience-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal className="max-w-2xl">
          <p className="label">03 / Experience</p>
          <h2 id="experience-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[54px]">
            4+ years of <span className="italic">hands-on</span> growth work
          </h2>
        </Reveal>
        <Button href={site.cv} variant="secondary" className="w-fit">
          <Download size={15} aria-hidden="true" /> Download CV
        </Button>
      </div>

      <div className="mt-14 divide-y divide-border border-y border-border">
        {roles.map(([date, title, company, description, skills], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <article className="group grid gap-4 rounded-xl px-2 py-9 transition-colors hover:bg-bg-alt/50 md:grid-cols-[220px_1fr] md:gap-12 md:px-4 md:py-11">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.04em] text-accent-hover tabular-nums">
                  {date}
                </p>
                <p className="mt-1.5 text-xs font-medium text-muted">{company}</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-primary sm:text-[32px]">
                  {title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary sm:text-base">{description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-white px-3 py-1 font-mono text-[11px] text-secondary"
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
