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
  ["Present", "Freelance SEO, AI Growth & Video Consultant", "Independent · Remote · Delhi", "Currently partnering with select brands on SEO, GEO / AI search visibility, Google Ads, and AI video creation (244K+ views). Actively seeking full-time opportunities in Germany, Australia, or the UAE while studying IELTS and German (A1)."]
];

export function MainContent() {
  return (
    <div className="grid gap-14">
      <section aria-labelledby="who-is-suraj">
        <p className="label">01 / Biography</p>
        <h2 id="who-is-suraj" className="heading-section mt-3 text-3xl sm:text-4xl">
          Who is Suraj Kumar Chandravanshi?
        </h2>
        <div className="mt-5 grid gap-4 text-base leading-7 text-secondary sm:text-lg sm:leading-8">
          <p>
            Suraj Kumar Chandravanshi is a Delhi-based SEO, digital marketing, and AI growth specialist with over four years of hands-on experience. He helps B2B and B2C brands build organic visibility, capture AI search citations, lower paid acquisition costs, and produce high-retention AI video content.
          </p>
          <p>
            He has managed digital growth across more than ten client websites simultaneously — uniting technical SEO, Google &amp; Meta advertising, WordPress publishing, GA4 attribution, and modern AI workflows into one measurable system.
          </p>
        </div>
      </section>

      <section aria-labelledby="professional-experience">
        <p className="label">02 / Career</p>
        <h2 id="professional-experience" className="heading-section mt-3 text-3xl sm:text-4xl">
          Professional experience
        </h2>
        <div className="relative mt-7 grid gap-5 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border-strong">
          {roles.map(([date, title, company, text]) => (
            <article key={title} className="card-subtle relative ml-10 p-6">
              <span className="absolute -left-[34px] top-7 h-3 w-3 rounded-full bg-accent ring-8 ring-accent-soft" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.04em] text-accent-hover tabular-nums">
                {date}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-primary">{title}</h3>
              <p className="text-sm font-medium text-secondary">{company}</p>
              <p className="mt-3 text-sm leading-7 text-secondary">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-expertise">
        <p className="label">03 / Capabilities</p>
        <h2 id="skills-expertise" className="heading-section mt-3 text-3xl sm:text-4xl">
          Skills &amp; expertise
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {skillGroups.map(([title, text]) => (
            <article key={title} className="card p-6">
              <h3 className="font-serif text-2xl font-normal text-primary">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-secondary">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="tools-platforms">
        <p className="label">04 / Toolkit</p>
        <h2 id="tools-platforms" className="heading-section mt-3 text-3xl sm:text-4xl">
          Tools &amp; platforms
        </h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-border bg-white px-4 py-2 font-mono text-xs font-medium text-secondary"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      <section aria-labelledby="availability">
        <p className="label">05 / Mobility</p>
        <h2 id="availability" className="heading-section mt-3 text-3xl sm:text-4xl">
          Location &amp; availability
        </h2>
        <div className="card-subtle mt-5 flex gap-4 p-6">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <MapPin size={18} aria-hidden="true" />
          </span>
          <p className="text-sm leading-7 text-secondary sm:text-base">
            Based in Delhi, India. Actively seeking full-time employment, freelance engagements, and remote consulting. Open to international relocation — targeting Germany, Australia, and the UAE, while preparing for IELTS certification and German A1.
          </p>
        </div>
      </section>
    </div>
  );
}
