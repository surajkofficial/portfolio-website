import { MapPin } from "lucide-react";

const skillGroups = [
  ["SEO & GEO", "On-page, technical audits, keyword research, AI Overviews / GEO, link building, competitor analysis"],
  ["Paid Advertising", "Google Ads, Meta Ads, audience targeting, A/B testing, ROAS reporting"],
  ["AI & Video Creation", "AI video editing, AI video generation, visual storytelling, prompt engineering, viral short-form production (244K+ views on @Wrldfact)"],
  ["Social Media", "Content calendars, account management, brand engagement, organic growth"],
  ["Analytics & Reporting", "GA4, Search Console, SEMrush, Ahrefs, Looker Studio dashboards"],
  ["Content Marketing", "SEO blog writing, WordPress publishing, Canva visuals, conversion copywriting"],
  ["Web & UI/UX", "WordPress development, landing page design, Core Web Vitals, UI/UX design"]
];

const tools = ["Google Analytics 4", "Google Search Console", "Google Ads Manager", "Meta Ads Manager", "SEMrush", "Ahrefs", "WordPress", "Canva", "Looker Studio", "Google Sheets", "Microsoft Office"];

const roles = [
  ["Oct 2020 – Jan 2024", "SEO Executive & Social Media Manager", "AT Digital Work Agency · Delhi, India", "Managed end-to-end SEO campaigns, Google Ads, and social media strategies for multiple B2B and B2C clients simultaneously. Delivered monthly performance reports, optimised landing pages, and built link acquisition systems that drove consistent organic growth across diverse industries."],
  ["2021 – 2023", "Co-Founder & Digital Marketing Lead", "Independent Venture · Delhi, India", "Co-founded an independent digital marketing consultancy focused on SEO and paid advertising for SMBs. Responsible for client acquisition, strategy development, and full delivery of services. Built systems that allowed one-person delivery of multi-channel campaigns across search, social, and content."],
  ["Present", "Freelance SEO & Digital Marketing Consultant", "Independent · Remote · Delhi", "Currently working with select clients on SEO, Google Ads, and content strategy engagements. Actively seeking full-time opportunities in Germany, Australia, or the UAE. Studying IELTS and German (A1) to support international relocation."]
];

export function MainContent() {
  return (
    <div className="grid gap-14">
      <section aria-labelledby="who-is-suraj">
        <h2 id="who-is-suraj" className="heading-section text-3xl">Who is Suraj Kumar Chandravanshi?</h2>
        <div className="mt-5 grid gap-4 text-lg leading-8 text-secondary">
          <p>Suraj Kumar Chandravanshi is a Delhi-based SEO and Digital Marketing Specialist with over four years of hands-on professional experience. He helps B2B and B2C brands improve their online visibility, generate qualified leads, and grow revenue through data-driven digital marketing strategies.</p>
          <p>He specialises in organic search engine optimisation, Google Ads campaign management, Meta advertising, social media strategy, WordPress content publishing, and marketing performance reporting. He has managed digital marketing for more than ten client websites across a range of industries.</p>
        </div>
      </section>

      <section aria-labelledby="professional-experience">
        <h2 id="professional-experience" className="heading-section text-3xl">Professional Experience</h2>
        <div className="relative mt-6 grid gap-5 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border-strong">
          {roles.map(([date, title, company, text]) => (
            <article key={title} className="card-subtle relative ml-10 p-6">
              <span className="absolute -left-[34px] top-7 h-3 w-3 rounded-full bg-accent ring-8 ring-accent-soft" />
              <p className="text-xs font-semibold text-accent-hover tabular-nums">{date}</p>
              <h3 className="mt-2 font-serif text-xl font-medium text-primary">{title}</h3>
              <p className="text-sm font-medium text-secondary">{company}</p>
              <p className="mt-3 text-sm leading-7 text-secondary">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-expertise">
        <h2 id="skills-expertise" className="heading-section text-3xl">Skills & Expertise</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {skillGroups.map(([title, text]) => (
            <article key={title} className="card p-6">
              <h3 className="font-jakarta text-xl font-extrabold">{title}</h3>
              <p className="mt-3 text-secondary">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="tools-platforms">
        <h2 id="tools-platforms" className="heading-section text-3xl">Tools & Platforms</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {tools.map((tool) => <span key={tool} className="rounded-full bg-bg-alt px-4 py-2 text-sm font-bold text-secondary">{tool}</span>)}
        </div>
      </section>

      <section aria-labelledby="availability">
        <h2 id="availability" className="heading-section text-3xl">Location & Availability</h2>
        <div className="card mt-5 flex gap-4 p-6">
          <MapPin className="mt-1 shrink-0 text-blue" />
          <p className="text-secondary">Based in Delhi, India. Actively seeking full-time employment, freelance projects, and remote work opportunities. Open to international relocation — researching opportunities in Germany, Australia, and the UAE. Currently studying for IELTS certification and learning German at A1 beginner level to support international career goals.</p>
        </div>
      </section>
    </div>
  );
}
