import { SkillBar } from "@/components/ui/SkillBar";
import { Reveal } from "@/components/ui/Reveal";

const groups = [
  ["SEO & Organic", [["On-Page SEO", 95], ["Technical SEO", 88], ["Keyword Research", 92], ["Link Building", 82]]],
  ["Paid & Social", [["Google Ads", 90], ["Meta Ads", 87], ["Social Media Strategy", 85], ["Analytics & Reporting", 88]]],
  ["Content & Marketing", [["Content Strategy", 90], ["WordPress Publishing", 88], ["Reporting Dashboards", 86], ["Client Communication", 92]]]
] as const;

const tools = ["Google Analytics", "Search Console", "Google Ads", "Meta Ads Manager", "SEMrush", "Ahrefs", "WordPress", "Canva", "Looker Studio", "Google Sheets"];

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-bg-alt" aria-labelledby="skills-title">
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_0.9fr]">
        <Reveal>
          <p className="label">Skills & Tools</p>
          <h2 id="skills-title" className="heading-section mt-3 text-4xl md:text-5xl">The toolkit behind the results.</h2>
          <p className="mt-4 text-lg text-secondary">Not a list of logos — these are the tools I use daily to plan, execute, and report on real campaigns.</p>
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
              <div key={tool} className="card grid min-h-28 place-items-center p-4 text-center text-sm font-bold hover:ring-2 hover:ring-blue/20">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e8f0fe] text-blue">{tool.slice(0, 2)}</span>
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
