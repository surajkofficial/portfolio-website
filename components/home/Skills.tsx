import Image from "next/image";
import { ArrowUpRight, Play, Youtube } from "lucide-react";
import { SkillBar } from "@/components/ui/SkillBar";
import { Reveal } from "@/components/ui/Reveal";
import site from "@/data/site.json";
import { featuredVideoJsonLd } from "@/lib/seo";

const groups = [
  [
    "SEO & Organic",
    [
      ["On-Page SEO", 95],
      ["Technical SEO", 88],
      ["Keyword Research", 92],
      ["GEO / AI Search Optimization", 86],
      ["Link Building", 82]
    ]
  ],
  [
    "Paid & Social",
    [
      ["Google Ads", 90],
      ["Meta Ads", 87],
      ["Social Media Strategy", 85],
      ["Analytics & Reporting", 88]
    ]
  ],
  [
    "AI & Video Creation",
    [
      ["AI Video Editing & Storytelling", 92],
      ["AI Video Generation & Visual Direction", 88],
      ["Prompt Engineering & AI Workflows", 90],
      ["AI-Assisted SEO & Content Systems", 91]
    ]
  ],
  [
    "Content & Delivery",
    [
      ["Content Strategy", 90],
      ["WordPress Publishing", 88],
      ["Reporting Dashboards", 86],
      ["Client Communication", 92]
    ]
  ]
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
  const video = site.featuredVideo;
  const videoSchema = featuredVideoJsonLd();

  return (
    <section id="skills" className="section-padding border-y border-border bg-bg-alt/60" aria-labelledby="skills-title">
      <div className="site-container">
        <Reveal className="max-w-2xl">
          <p className="label">Skills &amp; toolkit</p>
          <h2 id="skills-title" className="heading-section mt-3 text-[34px] text-primary sm:text-4xl md:text-[46px]">
            Tools and craft behind the results
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary sm:text-lg">
            From technical SEO and paid media to AI video editing and generative storytelling — these are the disciplines I execute daily.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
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

          <div className="grid gap-6 lg:sticky lg:top-24">
            <Reveal delay={0.06}>
              <article className="overflow-hidden rounded-[22px] border border-[#2b2a27] bg-[#141413] p-5 text-[#faf9f5] shadow-card sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${video.title} on YouTube (${video.views} views)`}
                    className="group relative mx-auto block w-[156px] shrink-0 overflow-hidden rounded-2xl border border-[#faf9f5]/15 bg-black sm:mx-0 sm:w-[144px]"
                  >
                    <Image
                      src={video.thumbnail}
                      alt={`${video.title} — AI-edited YouTube Short with ${video.views} views`}
                      width={720}
                      height={1280}
                      className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      className="absolute inset-0 grid place-items-center bg-black/25 transition-colors group-hover:bg-black/15"
                      aria-hidden="true"
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-[#faf9f5] shadow-card-hover transition-transform duration-200 group-hover:scale-105">
                        <Play size={18} className="ml-0.5 fill-current" />
                      </span>
                    </span>
                  </a>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-[#f3a88d]">
                        AI Video Showcase
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#faf9f5]/15 px-3 py-1 text-xs font-semibold text-[#faf9f5] tabular-nums">
                        {video.views} views
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-[#faf9f5]">
                      &ldquo;{video.title}&rdquo;
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#faf9f5]/72">
                      Top-performing AI-edited &amp; AI-generated Short built for high retention and cinematic storytelling.
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-[#faf9f5] transition-colors hover:bg-accent-hover"
                      >
                        <Play size={13} aria-hidden="true" className="fill-current" /> Watch Short
                      </a>
                      <a
                        href={site.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#faf9f5]/20 px-4 py-2 text-xs font-semibold text-[#faf9f5]/90 transition-colors hover:border-[#faf9f5]/50 hover:text-[#faf9f5]"
                      >
                        <Youtube size={14} aria-hidden="true" /> {video.channel} <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-2">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="card flex items-center gap-2.5 p-3 text-left sm:gap-3.5 sm:p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-bg sm:h-11 sm:w-11">
                      <Image
                        src={tool.icon}
                        alt={`${tool.name} logo`}
                        width={26}
                        height={26}
                        unoptimized
                        className="h-5 w-5 object-contain sm:h-6 sm:w-6"
                      />
                    </span>
                    <span className="min-w-0 text-xs font-medium leading-snug text-primary sm:text-sm">{tool.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
    </section>
  );
}
