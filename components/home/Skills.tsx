import Image from "next/image";
import { SkillBar } from "@/components/ui/SkillBar";
import { Reveal } from "@/components/ui/Reveal";

const groups = [
  ["SEO & Organic", [["On-Page SEO", 95], ["Technical SEO", 88], ["Keyword Research", 92], ["Link Building", 82]]],
  ["Paid & Social", [["Google Ads", 90], ["Meta Ads", 87], ["Social Media Strategy", 85], ["Analytics & Reporting", 88]]],
  ["Content & Marketing", [["Content Strategy", 90], ["WordPress Publishing", 88], ["Reporting Dashboards", 86], ["Client Communication", 92]]]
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
    <section id="skills" className="section-padding bg-bg-alt" aria-labelledby="skills-title">
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_0.9fr]">
        <Reveal>
          <p className="label">Skills & Tools</p>
          <h2 id="skills-title" className="heading-section mt-3 text-4xl md:text-5xl">Tools & Skills Behind the Results</h2>
          <p className="mt-4 text-lg text-secondary">
            Not a list of logos — these are the tools I use daily to plan, execute, and report on real campaigns.
          </p>
          <div className="mt-8 grid gap-7">
            {groups.map(([title, skills]) => (
              <div key={title} className="card p-6">
                <h3 className="mb-5 font-jakarta text-xl font-extrabold">{title}</h3>
                <div className="grid gap-4">
                  {skills.map(([label, value]) => <SkillBar key={label} label={label} value={value} />)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="lg:pt-28" delay={0.1}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {tools.map((tool) => (
              <div key={tool.name} className="card grid min-h-32 place-items-center gap-3 p-4 text-center text-sm font-bold hover:ring-2 hover:ring-blue/20">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-sm ring-1 ring-border">
                  <Image
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    width={34}
                    height={34}
                    className="max-h-9 w-auto object-contain"
                  />
                </span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
