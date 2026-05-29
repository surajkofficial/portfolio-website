import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";

const roles = [
  ["Oct 2020 – Jan 2024", "SEO Executive & Social Media Manager", "AT Digital Work Agency · Delhi, India", "Managed end-to-end SEO campaigns, Google Ads, and social media strategies for multiple B2B and B2C clients simultaneously. Delivered monthly performance reports, optimised landing pages, and built link acquisition systems that drove consistent organic growth across diverse industries.", ["SEO", "Google Ads", "Meta Ads", "Reporting", "Client Management"]],
  ["2021 – 2023", "Co-Founder & Digital Marketing Lead", "Independent Venture · Delhi, India", "Co-founded an independent digital marketing consultancy focused on SEO and paid advertising for SMBs. Responsible for client acquisition, strategy development, and full delivery of services. Built systems that allowed one-person delivery of multi-channel campaigns across search, social, and content.", ["Business Development", "Strategy", "SEO", "Paid Ads", "SMB Consulting"]],
  ["Present", "Freelance SEO & Digital Marketing Consultant", "Independent · Remote · Delhi", "Currently working with select clients on SEO, Google Ads, and content strategy engagements. Actively seeking full-time opportunities in Germany, Australia, or the UAE. Studying IELTS and German (A1) to support international relocation.", ["Open to Relocate", "Full-time & Freelance", "IELTS Prep", "German A1"]]
] as const;

export function Experience() {
  return (
    <section id="experience" className="section-padding site-container" aria-labelledby="experience-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal className="max-w-3xl">
          <p className="label">Experience</p>
          <h2 id="experience-title" className="heading-section mt-3 text-4xl md:text-5xl">4+ Years of Hands-On SEO & Digital Marketing Experience</h2>
          <p className="mt-4 text-lg text-secondary">4+ years across agency and independent engagements. Every role focused on one thing: results.</p>
        </Reveal>
        <Button href={site.cv} variant="secondary">Download CV <Download size={16} /></Button>
      </div>
      <div className="relative mt-12 grid gap-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-blue/30 md:ml-8">
        {roles.map(([date, title, company, description, skills], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <article className="relative ml-12 rounded-2xl border border-border bg-white p-6 shadow-sm">
              <span className="absolute -left-[50px] top-7 h-4 w-4 rounded-full bg-blue ring-8 ring-[#e8f0fe]" />
              <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-blue">{date}</p>
              <h3 className="mt-3 font-jakarta text-2xl font-extrabold">{title}</h3>
              <p className="mt-1 font-bold text-secondary">{company}</p>
              <p className="mt-4 text-secondary">{description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => <span key={skill} className="rounded-full bg-bg-alt px-3 py-1 text-xs font-bold text-secondary">{skill}</span>)}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
