import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { VideoReelCard } from "@/components/home/VideoReelCard";
import site from "@/data/site.json";
import { featuredVideoJsonLd } from "@/lib/seo";

const capabilities = [
  {
    code: "A",
    title: "Organic Search & GEO",
    proof: "+340% traffic",
    description: "Ranking for competitive commercial keywords across Google and getting cited inside ChatGPT, Perplexity, Claude, and AI Overviews.",
    tags: ["Technical SEO", "On-Page & Schema", "Keyword Mapping", "GEO / AEO", "Link Strategy"]
  },
  {
    code: "B",
    title: "Performance Paid Media",
    proof: "−38% CPA · 4.2× ROAS",
    description: "Full-funnel Google and Meta campaigns built around clean conversion tracking, sharp creative hooks, and strict lead-quality control.",
    tags: ["Google Search Ads", "Shopping & Display", "Meta Ads Manager", "A/B Creative Testing", "CRO"]
  },
  {
    code: "C",
    title: "AI & Video Creation",
    proof: "244K+ Short views",
    description: "High-retention short-form storytelling using AI video generation, cinematic editing, voice pacing, and repeatable prompt workflows.",
    tags: ["AI Video Editing", "AI Video Generation", "Visual Direction", "Prompt Engineering", "Retention Hooks"]
  },
  {
    code: "D",
    title: "Analytics & Web Systems",
    proof: "10+ sites managed",
    description: "Decision-ready dashboards and fast, responsive WordPress/Next.js landing pages wired cleanly from impression to booked inquiry.",
    tags: ["GA4 & Events", "Search Console", "Looker Studio", "WordPress", "Core Web Vitals"]
  }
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
    <section id="skills" className="section-padding border-y border-border bg-bg-alt/65" aria-labelledby="skills-title">
      <div className="site-container">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="label">04 / Craft &amp; AI reel</p>
            <h2 id="skills-title" className="heading-section mt-3 text-[36px] text-primary sm:text-5xl md:text-[56px]">
              Proof over <span className="italic">progress bars</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-secondary">
            Real outcomes, tools used daily, and a live click-to-play reel of my top AI video.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          {/* 2x2 Capability Matrix */}
          <div className="grid gap-5 sm:grid-cols-2">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.code} delay={idx * 0.04}>
                <article className="card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-muted">{cap.code}</span>
                      <span className="rounded-full bg-green-soft px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.04em] text-green tabular-nums">
                        {cap.proof}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-normal tracking-[-0.015em] text-primary">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-secondary">{cap.description}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-bg px-2.5 py-1 text-[11px] font-medium text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Click-to-Play AI Video Reel + Tool Stack */}
          <div className="grid gap-6 lg:sticky lg:top-24">
            <Reveal delay={0.08}>
              <VideoReelCard
                title={video.title}
                channel={video.channel}
                url={video.url}
                channelUrl={site.youtube}
                thumbnail={video.thumbnail}
                views={video.views}
              />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="card-subtle p-5">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                  Daily software stack
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
                  {tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center gap-2.5 rounded-xl border border-border bg-bg p-2.5 transition-colors hover:border-border-strong hover:bg-white"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border bg-white">
                        <Image
                          src={tool.icon}
                          alt={`${tool.name} logo`}
                          width={20}
                          height={20}
                          unoptimized
                          className="h-5 w-5 object-contain"
                        />
                      </span>
                      <span className="min-w-0 text-xs font-medium leading-snug text-primary">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
    </section>
  );
}
