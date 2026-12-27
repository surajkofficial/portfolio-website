import site from "@/data/site.json";
import { type Article } from "@/lib/articles";

export const seoDefaults = {
  siteName: "Suraj Kumar Chandravanshi",
  baseUrl: site.url,
  defaultImage: `${site.url}/assets/og-card.png`,
  authorId: `${site.url}/about#person`,
  organizationId: `${site.url}/#organization`,
  websiteId: `${site.url}/#website`
};

export const serviceAreaServed = [
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "United Arab Emirates" }
] as const;

export function canonicalUrl(path = "") {
  const cleanPath = path === "/" || path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${cleanPath}`;
}

export const pageSeo = {
  home: {
    path: "/",
    title: "Freelance SEO Expert Delhi | Suraj Kumar Chandravanshi",
    description: "Hire Suraj, a Delhi-based SEO & digital marketing specialist with 4+ years. +340% traffic, -38% CPA. Available for India, Germany & Australia."
  },
  about: {
    path: "/about",
    title: "About Suraj Chandravanshi | SEO Specialist Delhi",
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
    logo: {
      "@type": "ImageObject",
      url: seoDefaults.defaultImage,
      width: 1200,
      height: 630
    },
    sameAs: [site.linkedin, site.youtube, site.instagram, site.twitter, site.reddit].filter(Boolean)
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": seoDefaults.authorId,
    name: site.name,
    alternateName: site.shortName,
    jobTitle: "SEO & Digital Marketing Specialist",
    description: "Delhi-based SEO and digital marketing specialist helping brands improve organic visibility, paid performance, content systems, and reporting.",
    url: site.url,
    image: seoDefaults.defaultImage,
    email: site.email,
    telephone: "+919873922652",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN"
    },
    knowsAbout: [
      "SEO",
      "Technical SEO",
      "Generative Engine Optimization (GEO)",
      "Answer Engine Optimization (AEO)",
      "Entity SEO",
      "Google Ads",
      "Meta Ads",
      "Content Strategy",
      "Social Media Marketing",
      "GA4",
      "Search Console",
      "Looker Studio",
      "Core Web Vitals",
      "AI Video Editing",
      "AI Video Generation",
      "Prompt Engineering"
    ],
    knowsLanguage: ["Hindi", "English", "German"],
    sameAs: [site.linkedin, site.youtube, site.instagram, site.twitter, site.reddit].filter(Boolean),
    mainEntityOfPage: canonicalUrl("/")
  };
}

export function professionalServiceJsonLd() {
  const services = [
    "SEO audits",
    "Technical SEO",
    "Google Ads management",
    "Meta Ads management",
    "SEO content strategy",
    "Social media marketing",
    "GA4 analytics reporting"
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#professional-service`,
    name: "Suraj Kumar Chandravanshi SEO & Digital Marketing Services",
    description: pageSeo.home.description,
    url: site.url,
    image: seoDefaults.defaultImage,
    email: site.email,
    telephone: "+919873922652",
    priceRange: "$$",
    founder: { "@id": seoDefaults.authorId },
    employee: { "@id": seoDefaults.authorId },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN"
    },
    areaServed: serviceAreaServed,
    serviceType: services,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO and Digital Marketing Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
          provider: { "@id": seoDefaults.authorId }
        }
      }))
    }
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": seoDefaults.websiteId,
    name: site.name,
    url: site.url,
    description: "Freelance SEO, digital marketing, and Growth Logs by Suraj Kumar Chandravanshi.",
    publisher: { "@id": seoDefaults.organizationId },
    inLanguage: "en-IN"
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

export function featuredVideoJsonLd() {
  const video = site.featuredVideo;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${site.url}${video.thumbnail}`],
    contentUrl: video.url,
    embedUrl: "https://www.youtube.com/embed/yzJ78A0MM6Y",
    author: { "@id": seoDefaults.authorId },
    publisher: {
      "@type": "Organization",
      name: video.channel,
      url: site.youtube
    },
    interactionStatistic: {
      "@type": "InteractionCounter",
      interactionType: { "@type": "WatchAction" },
      userInteractionCount: video.viewCount
    }
  };
}
