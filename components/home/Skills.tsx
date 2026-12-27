import Image from "next/image";
import { SkillBar } from "@/components/ui/SkillBar";
import { Reveal } from "@/components/ui/Reveal";

const groups = [
  ["SEO & Organic", [["On-Page SEO", 95], ["Technical SEO", 88], ["Keyword Research", 92], ["GEO / AI Search Optimization", 86], ["Link Building", 82]]],
  ["Paid & Social", [["Google Ads", 90], ["Meta Ads", 87], ["Social Media Strategy", 85], ["Analytics & Reporting", 88]]],
  ["Content & Delivery", [["Content Strategy", 90], ["WordPress Publishing", 88], ["Reporting Dashboards", 86], ["Client Communication", 92]]]
] as const;

const tools = [
  { name: "Google Analytics", icon: "/tool-icons/google-analytics.svg" },
  { name: "Search Console", icon: "/tool-icons/search-console.svg" },
  { name: "Google Ads", icon: "/tool-icons/google-ads.svg" },
  { name: "Meta Ads Manager", icon: "/tool-icons/meta.svg" },
  { name: "SEMrush", icon: "/tool-icons/semrush.svg" },
  { name: "Ahrefs", icon: "/tool-icons/ahrefs.png" },
  { name: "WordPress", icon: "/tool-icons/wordpress.svg" },
  { name: "Canva", icon: "/tool-icons/canva.svg" },
  { name: "Looker Studio", icon: "/tool-icons/looker-studio.svg" },
  { name: "Google Sheets", icon: "/tool-icons/google-sheets.svg" }
];

export function Skills() {
  return (
    <section id="skills" className="section-padding border-y border-border bg-bg-alt/60" aria-labelledby="skills-title">
      <div className="site-container">
        <Reveal className="max-w-2xl">
          <p className="label">Skills &amp; toolkit</p>
          <h2 id="skills-title" className="heading-section mt-3 text-[34px] text-primary sm:text-4xl md:text-[46px]">
            Tools and craft behind the results
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            Not a wall of logos — these are the platforms and disciplines I use daily to audit, execute, and report on real campaigns.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal className="grid gap-5">
            {groups.map(([title, skills]) => (
              <div key={title} className="card-subtle p-6">
                <h3 className="mb-5 font-serif text-xl font-medium text-primary">{title}</h3>
                <div className="grid gap-4">
                  {skills.map(([label, value]) => (
                    <SkillBar key={label} label={label} value={value} />
                  ))}
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-2">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="card flex items-center gap-3.5 p-4 text-left"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-bg">
                    <Image
                      src={tool.icon}
                      alt={`${tool.name} logo`}
                      width={26}
                      height={26}
                      unoptimized
                      className="h-6 w-6 object-contain"
                    />
                  </span>
                  <span className="min-w-0 truncate text-sm font-medium text-primary">{tool.name}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
