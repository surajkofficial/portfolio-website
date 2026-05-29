import site from "@/data/site.json";
import { type Article } from "@/lib/articles";

export const seoDefaults = {
  siteName: "Suraj Kumar Chandravanshi",
  baseUrl: site.url,
  defaultImage: `${site.url}/assets/surajjkofficial-png.png`,
  authorId: `${site.url}/about#person`,
  organizationId: `${site.url}/#organization`,
  websiteId: `${site.url}/#website`
};

export const internationalLanguages = {
  "x-default": site.url,
  "en-IN": site.url,
  "en-AU": site.url,
  "en-AE": site.url,
  "en-DE": site.url
};

export function canonicalUrl(path = "") {
  const cleanPath = path === "/" ? "" : path;
  return `${site.url}${cleanPath}`;
}

export function languageAlternates(path = "") {
  const url = canonicalUrl(path);
  return Object.fromEntries(
    Object.keys(internationalLanguages).map((locale) => [locale, url])
  );
}

export const pageSeo = {
  home: {
    path: "/",
    title: "Freelance SEO Expert Delhi | Suraj Kumar Chandravanshi",
    description: "Hire Suraj, a Delhi-based SEO & digital marketing specialist with 4+ years. +340% traffic, -38% CPA. Available for India, Germany & Australia."
  },
  about: {
    path: "/about",
    title: "About Suraj Kumar Chandravanshi | SEO Specialist Delhi, India",
    description: "Learn about Suraj Kumar Chandravanshi — 4+ years SEO & digital marketing expertise, real case studies, and a methodology built around measurable growth."
  },
  growthLogs: {
    path: "/growth-logs",
    title: "Growth Logs by Suraj | SEO, AI and Marketing Notes",
    description: "Suraj Kumar Chandravanshi's SEO blog India — real case studies, Google Ads experiments, and digital marketing lessons. Updated monthly."
  }
} as const;

const articleSeo: Record<string, { title: string; description: string }> = {
  "how-i-use-ai-to-10x-my-seo-workflow": {
    title: "AI SEO Workflow: How I Scale Content Without Losing Voice",
    description: "See how I use AI for SEO research, briefs, outlines, competitor checks, and content quality while keeping strategy and human judgment in control."
  },
  "seo-ranking-case-study": {
    title: "90-Day SEO Case Study: Rankings, Traffic and Revenue Growth",
    description: "A practical SEO case study showing how technical cleanup, content depth, keyword mapping, and internal links improved rankings and revenue growth."
  },
  "building-this-portfolio": {
    title: "Portfolio Build Log: Lessons From Shipping My Website Fast",
    description: "What I learned building a personal portfolio fast, improving clarity, SEO, design discipline, and proof for clients, recruiters, and collaborators."
  },
  "linkedin-content-system": {
    title: "LinkedIn Content System: How I Built Consistency in 60 Days",
    description: "My repeatable LinkedIn content system for marketers, including idea capture, weekly drafting, editing, publishing, and repurposing without burnout."
  },
  "meta-ads-learnings": {
    title: "Meta Ads Lessons: Creative, Attention and Better Campaigns",
    description: "Six months of Meta Ads lessons on creative quality, hooks, audience fit, landing page match, and why weak ads waste budget faster than targeting."
  },
  "freelancing-to-agency": {
    title: "Freelancer to Agency Mindset: Systems, Ownership and Growth",
    description: "Lessons from moving from freelance execution to agency systems, including communication, documentation, reporting rhythm, and client ownership."
  },
  "keyword-research-process": {
    title: "Keyword Research Process: Fast, Deep and Repeatable SEO",
    description: "A practical keyword research process for SEO projects, covering business context, search intent, prioritization, page planning, and measurement."
  },
  "notion-system-for-marketers": {
    title: "Notion System for Marketers: Campaigns, Content and Clients",
    description: "How I organize marketing work in Notion with client pages, tasks, campaign logs, content calendars, reporting links, and learning notes clearly."
  },
  "personal-brand-in-india": {
    title: "Personal Branding for Indian Marketers: How I Build Trust",
    description: "A practical look at personal branding for Indian marketers, sharing proof, campaign lessons, SEO breakdowns, and career notes to build trust."
  },
  "ai-tools-for-marketers-2025": {
    title: "AI Tools for Marketers: 10 Practical Ways I Save Time",
    description: "The AI tools and workflows I use as a digital marketer to summarize competitors, build outlines, classify keywords, write reports, and save time."
  },
  "moving-abroad-as-marketer": {
    title: "Work Abroad as a Marketer: Germany, Australia and UAE Notes",
    description: "My research on working abroad as a marketer, including Germany, Australia, and UAE opportunities, skills, preparation, relocation, and career fit."
  },
  "google-ads-audit-checklist": {
    title: "Google Ads Audit Checklist: 12 Checks Before Campaign Launch",
    description: "A Google Ads audit checklist covering tracking, targeting, keywords, negatives, ad copy, landing pages, conversion actions, bidding, and reports."
  }
};

export function articleSeoTitle(article: Article) {
  return articleSeo[article.slug]?.title ?? article.title;
}

export function articleSeoDescription(article: Article) {
  return articleSeo[article.slug]?.description ?? article.excerpt;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": seoDefaults.organizationId,
    name: site.name,
    url: site.url,
    logo: seoDefaults.defaultImage,
    sameAs: [site.linkedin, site.instagram, site.twitter, site.reddit].filter(Boolean)
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path)
    }))
  };
}

export function blogPostingJsonLd(article: Article) {
  const url = canonicalUrl(`/growth-logs/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#blogposting`,
    headline: article.title,
    description: articleSeoDescription(article),
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    author: { "@id": seoDefaults.authorId },
    publisher: { "@id": seoDefaults.organizationId },
    image: seoDefaults.defaultImage,
    mainEntityOfPage: url,
    url,
    inLanguage: "en-IN"
  };
}

export function personReferenceJsonLd() {
  return {
    "@type": "Person",
    "@id": seoDefaults.authorId,
    name: seoDefaults.siteName,
    url: seoDefaults.baseUrl
  };
}
