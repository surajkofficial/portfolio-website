import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const outputDir = path.join(process.cwd(), "public", "assets", "services");

const services = [
  {
    slug: "seo-consultant-delhi",
    title: "SEO Consulting",
    subtitle: "Technical audits · Search intent · Links",
    accent: "#B83F1D",
    soft: "#F7E9E3",
    metric: "+340%",
    chips: ["Search Console", "Technical SEO", "Content Map"]
  },
  {
    slug: "google-ads-management-india",
    title: "Google Ads",
    subtitle: "Match types · Negative lists · ROAS",
    accent: "#1B5142",
    soft: "#E3EEE9",
    metric: "4.2×",
    chips: ["Search Ads", "Conversions", "ROAS"]
  },
  {
    slug: "meta-ads-facebook-instagram",
    title: "Meta Ads",
    subtitle: "Creative hooks · Testing · Conversion",
    accent: "#B83F1D",
    soft: "#F7E9E3",
    metric: "A/B",
    chips: ["Hooks", "Audiences", "Landing Page"]
  },
  {
    slug: "content-strategy-seo",
    title: "Content Strategy",
    subtitle: "Topic clusters · Briefs · E-E-A-T",
    accent: "#1B5142",
    soft: "#E3EEE9",
    metric: "Clusters",
    chips: ["Briefs", "E-E-A-T", "Internal Links"]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media",
    subtitle: "Brand voice · Short video · Rhythm",
    accent: "#B83F1D",
    soft: "#F7E9E3",
    metric: "30D",
    chips: ["LinkedIn", "Instagram", "AI Shorts"]
  },
  {
    slug: "analytics-reporting-ga4",
    title: "GA4 Analytics",
    subtitle: "Events · Attribution · Looker Studio",
    accent: "#1B5142",
    soft: "#E3EEE9",
    metric: "KPIs",
    chips: ["GA4 Events", "Looker", "Search Console"]
  },
  {
    slug: "web-design-ui-ux-delhi",
    title: "Web & UI/UX",
    subtitle: "Speed · Clarity · Conversion flow",
    accent: "#B83F1D",
    soft: "#F7E9E3",
    metric: "CWV",
    chips: ["UX Audit", "Core Vitals", "CRO"]
  }
];

function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function serviceSvg(service) {
  const chipMarkup = service.chips
    .map((chip, index) => {
      const x = 92 + index * 204;
      return `
        <rect x="${x}" y="628" width="186" height="44" rx="22" fill="#F9F8F3" stroke="#E1DBD0"/>
        <text x="${x + 93}" y="656" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="600" fill="#524E48">${escape(chip)}</text>
      `;
    })
    .join("");

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#111110" flood-opacity="0.08"/>
        </filter>
      </defs>
      <rect width="1200" height="800" fill="#F9F8F3"/>
      <circle cx="1030" cy="130" r="190" fill="#EFEBE2"/>
      <circle cx="1040" cy="660" r="150" fill="${service.soft}"/>

      <rect x="58" y="58" width="1084" height="684" rx="28" fill="#FFFFFF" stroke="#E1DBD0" filter="url(#shadow)"/>
      <rect x="92" y="94" width="1016" height="68" rx="18" fill="#F9F8F3" stroke="#E1DBD0"/>
      <circle cx="128" cy="128" r="7" fill="#111110"/>
      <circle cx="152" cy="128" r="7" fill="${service.accent}"/>
      <circle cx="176" cy="128" r="7" fill="#CBC3B4"/>
      <rect x="216" y="121" width="280" height="14" rx="7" fill="#E1DBD0"/>
      <text x="1076" y="133" text-anchor="end" font-family="Courier New, monospace" font-size="14" fill="#6C675F">THE GROWTH MONOGRAPH</text>

      <!-- Obsidian metric feature card -->
      <rect x="92" y="200" width="396" height="340" rx="24" fill="#111110"/>
      <circle cx="156" cy="264" r="24" fill="${service.accent}"/>
      <text x="156" y="273" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-style="italic" fill="#F9F8F3">S</text>
      <text x="200" y="270" font-family="Courier New, monospace" font-size="14" fill="#F2A082">VERIFIED SYSTEM</text>

      <text x="128" y="380" font-family="Georgia, serif" font-size="78" fill="#F9F8F3">${escape(service.metric)}</text>
      <text x="128" y="440" font-family="Georgia, serif" font-size="28" fill="#F9F8F3">${escape(service.title)}</text>
      <text x="128" y="484" font-family="Arial, sans-serif" font-size="17" fill="#CBC3B4">${escape(service.subtitle)}</text>

      <text x="92" y="594" font-family="Courier New, monospace" font-size="15" font-weight="700" fill="${service.accent}">SURAJ KUMAR CHANDRAVANSHI · PORTFOLIO</text>

      <!-- Right editorial cards -->
      <rect x="524" y="200" width="584" height="114" rx="22" fill="#F9F8F3" stroke="#E1DBD0"/>
      <text x="556" y="246" font-family="Georgia, serif" font-size="24" fill="#111110">Growth Architecture</text>
      <text x="556" y="282" font-family="Arial, sans-serif" font-size="16" fill="#524E48">Search intent, paid efficiency, AI visibility &amp; decision reporting.</text>

      <rect x="524" y="340" width="584" height="200" rx="22" fill="#FFFFFF" stroke="#E1DBD0"/>
      <rect x="556" y="372" width="128" height="20" rx="10" fill="${service.soft}"/>
      <rect x="698" y="372" width="96" height="20" rx="10" fill="#EFEBE2"/>
      <polyline points="564,492 652,456 742,470 834,414 928,430 1068,382" fill="none" stroke="${service.accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="1068" cy="382" r="9" fill="#111110"/>

      <rect x="750" y="641" width="358" height="18" rx="9" fill="#EFEBE2"/>
      ${chipMarkup}
    </svg>
  `;
}

await mkdir(outputDir, { recursive: true });

for (const service of services) {
  const svg = serviceSvg(service);
  await writeFile(path.join(outputDir, `${service.slug}.svg`), svg, "utf8");
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(path.join(outputDir, `${service.slug}.webp`));
}

console.log(`Generated ${services.length} Growth Monograph service images in ${outputDir}`);
