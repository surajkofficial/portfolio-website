import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const outputDir = path.join(process.cwd(), "public", "assets", "services");

const services = [
  {
    slug: "seo-consultant-delhi",
    title: "SEO Consulting",
    subtitle: "Technical audit, intent map, internal links",
    accent: "#ff6b4a",
    metric: "+340%",
    chips: ["Search Console", "Technical SEO", "Content Map"]
  },
  {
    slug: "google-ads-management-india",
    title: "Google Ads",
    subtitle: "Cleaner campaigns, tracking, CPA control",
    accent: "#fbbc04",
    metric: "4.2x",
    chips: ["Search Ads", "Conversions", "ROAS"]
  },
  {
    slug: "meta-ads-facebook-instagram",
    title: "Meta Ads",
    subtitle: "Creative testing and offer clarity",
    accent: "#9334e6",
    metric: "A/B",
    chips: ["Hooks", "Audience", "Landing Page"]
  },
  {
    slug: "content-strategy-seo",
    title: "Content Strategy",
    subtitle: "Topic clusters, briefs, refresh systems",
    accent: "#34a853",
    metric: "Clusters",
    chips: ["Briefs", "E-E-A-T", "Internal Links"]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media",
    subtitle: "Brand voice, calendar, publishing rhythm",
    accent: "#1a73e8",
    metric: "30D",
    chips: ["LinkedIn", "Instagram", "Content Pillars"]
  },
  {
    slug: "analytics-reporting-ga4",
    title: "GA4 Analytics",
    subtitle: "Events, conversions, Looker dashboards",
    accent: "#d7e35f",
    metric: "KPI",
    chips: ["GA4", "Looker", "Search Console"]
  },
  {
    slug: "web-design-ui-ux-delhi",
    title: "Web & UI/UX",
    subtitle: "Fast pages, clear journeys, SEO structure",
    accent: "#1f1f1f",
    metric: "CWV",
    chips: ["UX Audit", "Core Web Vitals", "CRO"]
  }
];

function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function serviceSvg(service) {
  const chipMarkup = service.chips
    .map((chip, index) => {
      const x = 92 + index * 210;
      return `
        <rect x="${x}" y="628" width="178" height="46" rx="23" fill="#f8f9fa" stroke="#e8eaed"/>
        <text x="${x + 24}" y="658" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="700" fill="#5f6368">${escape(chip)}</text>
      `;
    })
    .join("");

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
        <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2" fill="#1a73e8" opacity="0.11"/>
        </pattern>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#3c4043" flood-opacity="0.16"/>
        </filter>
      </defs>
      <rect width="1200" height="800" fill="#ffffff"/>
      <rect width="1200" height="800" fill="url(#dots)"/>
      <circle cx="1010" cy="142" r="190" fill="#e8f0fe"/>
      <circle cx="1040" cy="650" r="150" fill="${service.accent}" opacity="0.12"/>
      <rect x="58" y="58" width="1084" height="684" rx="32" fill="#ffffff" stroke="#e8eaed" filter="url(#shadow)"/>
      <rect x="92" y="96" width="1016" height="74" rx="18" fill="#f8f9fa" stroke="#e8eaed"/>
      <circle cx="128" cy="133" r="10" fill="#ea4335"/>
      <circle cx="160" cy="133" r="10" fill="#fbbc04"/>
      <circle cx="192" cy="133" r="10" fill="#34a853"/>
      <rect x="246" y="119" width="320" height="18" rx="9" fill="#dfe3e7"/>
      <rect x="92" y="210" width="360" height="322" rx="26" fill="#1f1f1f"/>
      <circle cx="176" cy="294" r="48" fill="${service.accent}"/>
      <text x="92" y="608" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="800" fill="#1a73e8">SURAJ CHANDRAVANSHI</text>
      <text x="126" y="376" font-family="Inter, Arial, sans-serif" font-size="88" font-weight="900" fill="#ffffff">${escape(service.metric)}</text>
      <text x="126" y="438" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="800" fill="#ffffff">${escape(service.title)}</text>
      <text x="126" y="476" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="600" fill="#dfe3e7">${escape(service.subtitle)}</text>
      <rect x="506" y="210" width="484" height="104" rx="22" fill="#f8f9fa" stroke="#e8eaed"/>
      <text x="538" y="252" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="800" fill="#1f1f1f">Growth dashboard</text>
      <text x="538" y="286" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="600" fill="#5f6368">Search, paid media, content and reporting decisions.</text>
      <rect x="506" y="354" width="484" height="182" rx="22" fill="#ffffff" stroke="#e8eaed"/>
      <polyline points="540,480 610,444 684,462 754,406 828,424 956,382" fill="none" stroke="${service.accent}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="540" y="388" width="118" height="18" rx="9" fill="#e8f0fe"/>
      <rect x="540" y="424" width="84" height="18" rx="9" fill="#e6f4ea"/>
      <rect x="540" y="568" width="318" height="18" rx="9" fill="#dfe3e7"/>
      <rect x="540" y="602" width="246" height="18" rx="9" fill="#dfe3e7"/>
      ${chipMarkup}
    </svg>
  `;
}

await mkdir(outputDir, { recursive: true });

for (const service of services) {
  const svg = serviceSvg(service);
  await writeFile(path.join(outputDir, `${service.slug}.svg`), svg, "utf8");
  await sharp(Buffer.from(svg)).webp({ quality: 84 }).toFile(path.join(outputDir, `${service.slug}.webp`));
}

console.log(`Generated ${services.length} service image sets in ${outputDir}`);
