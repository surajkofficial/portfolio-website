export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  label: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  highlights: Array<{ value: string; label: string }>;
  problem: string;
  process: string[];
  deliverables: string[];
  caseStudy: string;
  whoFor: string[];
  faqs: Array<{ question: string; answer: string }>;
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "seo-consultant-delhi",
    title: "SEO Consultant Delhi | Freelance SEO Expert Suraj",
    description: "Hire a freelance SEO consultant in Delhi for technical SEO, keyword strategy, content planning, and organic growth across India and global markets.",
    h1: "SEO Consultant in Delhi - Organic Growth That Compounds",
    label: "SEO Consulting",
    eyebrow: "Technical SEO, content architecture, and organic growth systems",
    image: "/assets/services/seo-consultant-delhi.webp",
    imageAlt: "Branded SEO consulting dashboard showing organic traffic, technical SEO and content mapping",
    highlights: [
      { value: "+340%", label: "organic traffic case study" },
      { value: "6-step", label: "technical-to-content process" },
      { value: "90 days", label: "early movement window" }
    ],
    problem: "Most websites do not lose rankings because of one mistake. They lose because technical issues, weak content structure, unclear search intent, and missing authority signals compound over time. I fix the foundation first, then build a search strategy that can grow month after month.",
    process: ["Technical SEO audit", "Keyword and intent mapping", "Competitor gap analysis", "On-page optimisation", "Content architecture", "Reporting and iteration"],
    deliverables: ["Technical SEO audit", "Keyword map", "Page-level recommendations", "Content brief system", "Internal link plan", "Monthly performance report"],
    caseStudy: "+340% organic traffic growth for an e-commerce brand after technical cleanup, content depth improvements, and stronger internal linking.",
    whoFor: ["E-commerce brands", "B2B service companies", "Local businesses in Delhi", "Founders who need direct SEO execution"],
    faqs: [
      { question: "Do you handle technical SEO and content together?", answer: "Yes. I connect technical fixes, keyword mapping, content planning, and reporting so organic growth has a clear system." },
      { question: "How long does SEO take?", answer: "Most projects show early ranking movement in 60-90 days. Bigger traffic growth usually needs 4-6 months of consistent execution." },
      { question: "Can you work with clients outside India?", answer: "Yes. I work remotely and am open to clients in Germany, Australia, UAE, and other English-speaking markets." },
      { question: "What should I ask before hiring an SEO consultant?", answer: "Ask about technical audits, keyword mapping, content quality, internal links, reporting, and how recommendations connect to revenue or qualified leads." },
      { question: "Do you provide an SEO audit before monthly work?", answer: "Yes. I prefer starting with an audit because it shows the real blockers, quick wins, and whether a monthly SEO plan is worth the investment." },
      { question: "How do you measure SEO success?", answer: "I track indexed pages, impressions, clicks, keyword movement, organic leads, page engagement, and whether important service pages are gaining visibility." }
    ],
    related: ["content-strategy-seo", "analytics-reporting-ga4"]
  },
  {
    slug: "google-ads-management-india",
    title: "Google Ads Management India | Suraj Chandravanshi",
    description: "Google Ads management for Indian and global brands focused on cleaner tracking, stronger lead quality, lower CPA, and profitable campaign decisions.",
    h1: "Google Ads Management in India - ROAS-Focused, Data-Backed",
    label: "Google Ads",
    eyebrow: "Search campaigns, conversion tracking, CPA control, and ROAS clarity",
    image: "/assets/services/google-ads-management-india.webp",
    imageAlt: "Branded Google Ads dashboard showing ROAS, conversion tracking and campaign optimisation",
    highlights: [
      { value: "-38%", label: "CPA improvement reference" },
      { value: "4.2x", label: "ROAS case study" },
      { value: "weekly", label: "search term optimisation" }
    ],
    problem: "Google Ads waste happens when campaigns are built around clicks instead of qualified demand. I rebuild structure, intent, keywords, copy, negatives, landing page fit, and reporting so every rupee has a clear job.",
    process: ["Account audit", "Conversion tracking review", "Keyword and match type cleanup", "Ad copy testing", "Negative keyword expansion", "Weekly optimisation"],
    deliverables: ["Campaign restructure", "Search term review", "Ad copy variants", "Negative keyword list", "Landing page notes", "CPA and ROAS reporting"],
    caseStudy: "-38% CPA and 4.2x ROAS for a B2B services campaign after restructuring search campaigns and improving lead quality.",
    whoFor: ["Lead generation teams", "B2B service brands", "Local businesses", "Founders spending on ads without clear reporting"],
    faqs: [
      { question: "Can you reduce wasted Google Ads spend?", answer: "Yes. I review search terms, match types, conversion actions, landing pages, and lead quality before scaling budgets." },
      { question: "Do you manage reporting?", answer: "Yes. I build simple reporting around CPA, ROAS, lead quality, and conversion trends." },
      { question: "Do you work with small budgets?", answer: "Yes, if the offer, tracking, and landing page are strong enough to test responsibly." },
      { question: "How much should a business spend on Google Ads?", answer: "The right budget depends on CPC, conversion rate, lead quality, and sales value. I usually start with a controlled test budget before scaling." },
      { question: "Why are my Google Ads getting clicks but no leads?", answer: "Common reasons include weak search intent, broad match waste, poor landing page fit, broken conversion tracking, or an offer that does not match the keyword." },
      { question: "Do you set up conversion tracking?", answer: "Yes. I review GA4, Google Ads conversions, lead forms, call actions, and thank-you pages so decisions are based on real outcomes." }
    ],
    related: ["analytics-reporting-ga4", "seo-consultant-delhi"]
  },
  {
    slug: "meta-ads-facebook-instagram",
    title: "Meta Ads Expert India | Suraj Chandravanshi",
    description: "Meta Ads management for Facebook and Instagram campaigns built around creative testing, audience clarity, landing page fit, and measurable growth.",
    h1: "Meta Ads Management - Facebook & Instagram Campaigns That Convert",
    label: "Meta Ads",
    eyebrow: "Creative testing, offer clarity, and paid social conversion paths",
    image: "/assets/services/meta-ads-facebook-instagram.webp",
    imageAlt: "Branded Meta Ads dashboard showing creative testing, audience strategy and landing page fit",
    highlights: [
      { value: "A/B", label: "creative angle testing" },
      { value: "full-funnel", label: "hook to landing page review" },
      { value: "weekly", label: "performance learning loops" }
    ],
    problem: "Meta Ads fail when creative, offer, audience, and landing page do not speak the same language. I focus on the full path from scroll-stopping hook to measurable conversion.",
    process: ["Offer and audience review", "Creative angle planning", "Campaign setup", "A/B testing", "Budget allocation", "Performance reporting"],
    deliverables: ["Campaign structure", "Creative testing plan", "Audience notes", "Copy angles", "Weekly optimisation", "Performance summary"],
    caseStudy: "Improved campaign clarity and reduced wasted spend by reviewing hooks, promise, audience fit, and landing page match before scaling.",
    whoFor: ["D2C brands", "Lifestyle products", "Service businesses", "Teams that need structured creative testing"],
    faqs: [
      { question: "Do you create Meta Ads strategy or only setup?", answer: "I handle strategy, structure, creative angle planning, testing, and performance review." },
      { question: "What matters most in Meta Ads?", answer: "Creative quality, offer clarity, and landing page match usually matter more than complex targeting." },
      { question: "Can Meta Ads work with SEO?", answer: "Yes. Paid social can test hooks and messages that later improve SEO content and landing pages." },
      { question: "Why are my Facebook or Instagram ads not converting?", answer: "Usually the issue is weak creative, unclear offer, poor landing page match, audience fatigue, or tracking that cannot separate real leads from noise." },
      { question: "How often should Meta Ads creatives be tested?", answer: "For active campaigns, I like a weekly learning rhythm with new hooks, formats, and offers tested before increasing spend." },
      { question: "Do Meta Ads work for service businesses?", answer: "Yes, when the service has a clear offer, a strong landing page, proof, and a campaign structure that filters for qualified enquiries." }
    ],
    related: ["social-media-marketing", "content-strategy-seo"]
  },
  {
    slug: "content-strategy-seo",
    title: "SEO Content Strategy India | Suraj Chandravanshi",
    description: "SEO content strategy for brands that need topic clusters, content briefs, editorial systems, internal links, and conversion-focused organic growth.",
    h1: "SEO Content Strategy - Editorial Systems That Rank and Convert",
    label: "Content Strategy",
    eyebrow: "Topic clusters, content briefs, editorial systems, and internal links",
    image: "/assets/services/content-strategy-seo.webp",
    imageAlt: "Branded content strategy dashboard showing topic clusters, briefs and internal links",
    highlights: [
      { value: "clusters", label: "built around search intent" },
      { value: "briefs", label: "ready for writers and editors" },
      { value: "refresh", label: "system for content decay" }
    ],
    problem: "Publishing more content does not guarantee growth. I build content systems around search intent, topic depth, E-E-A-T, internal links, and conversion goals.",
    process: ["Audience and offer review", "Topic cluster planning", "Keyword mapping", "Content brief creation", "Publishing workflow", "Performance refreshes"],
    deliverables: ["Content calendar", "SEO briefs", "Topic clusters", "Internal link map", "Refresh list", "Performance report"],
    caseStudy: "Built content briefs and internal link systems that helped priority pages become easier for Google and buyers to understand.",
    whoFor: ["SEO-led brands", "Founders building topical authority", "Blogs with low traffic", "Teams needing an editorial system"],
    faqs: [
      { question: "Do you write content?", answer: "I can write, brief, edit, or build the editorial system depending on the project scope." },
      { question: "What is a topic cluster?", answer: "A topic cluster connects one main page with supporting articles so Google understands topical authority." },
      { question: "Can AI help content strategy?", answer: "Yes, but only when human strategy, examples, and final editorial judgment stay in control." },
      { question: "How many blog posts should I publish each month?", answer: "It depends on authority, competition, and quality capacity. A smaller number of strong, internally linked posts usually beats many thin articles." },
      { question: "How do you choose blog topics for SEO?", answer: "I compare search intent, business value, ranking difficulty, existing content gaps, and whether the topic supports a service or conversion path." },
      { question: "Should old content be refreshed or deleted?", answer: "Useful pages should often be refreshed, expanded, merged, or internally linked better. Deletion only makes sense when content is obsolete or harmful." }
    ],
    related: ["seo-consultant-delhi", "social-media-marketing"]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing Delhi | Suraj Chandravanshi",
    description: "Organic social media marketing for LinkedIn, Instagram, and Facebook with content calendars, brand voice, community habits, and consistent growth.",
    h1: "Social Media Marketing - Consistent Growth Without the Noise",
    label: "Social Media",
    eyebrow: "Content calendars, brand voice, community habits, and posting rhythm",
    image: "/assets/services/social-media-marketing.webp",
    imageAlt: "Branded social media dashboard showing content calendar, brand voice and platform planning",
    highlights: [
      { value: "30-day", label: "content calendar rhythm" },
      { value: "3", label: "core platform systems" },
      { value: "brand", label: "voice and content pillars" }
    ],
    problem: "Social media becomes noisy when there is no system. I build repeatable content calendars, brand voice, posting rhythm, and engagement habits that make consistency realistic.",
    process: ["Brand voice review", "Content pillar planning", "Calendar creation", "Creative direction", "Publishing rhythm", "Engagement review"],
    deliverables: ["Monthly content calendar", "Post ideas", "Caption direction", "Creative notes", "Platform recommendations", "Performance notes"],
    caseStudy: "Built a LinkedIn content rhythm around real work, useful lessons, and repeatable weekly drafting habits.",
    whoFor: ["Founders", "Freelancers", "Service brands", "Teams needing consistent organic publishing"],
    faqs: [
      { question: "Which platforms do you support?", answer: "LinkedIn, Instagram, and Facebook are the main platforms I support for organic social systems." },
      { question: "Do you create a content calendar?", answer: "Yes. I structure content pillars, weekly ideas, and publishing rhythm." },
      { question: "Can social media support SEO?", answer: "Yes. Strong social content can build trust, distribute articles, and reveal topics your audience cares about." },
      { question: "How often should a business post on social media?", answer: "Consistency matters more than forcing daily posts. I usually build a realistic weekly rhythm around content pillars, proof, and audience questions." },
      { question: "What type of social content gets better engagement?", answer: "Useful lessons, proof, behind-the-scenes work, clear opinions, and practical examples usually outperform generic promotional posts." },
      { question: "Do you manage brand voice?", answer: "Yes. I define tone, content pillars, recurring formats, and examples so posts sound consistent without becoming robotic." }
    ],
    related: ["content-strategy-seo", "meta-ads-facebook-instagram"]
  },
  {
    slug: "analytics-reporting-ga4",
    title: "GA4 Analytics Setup India | Suraj Chandravanshi",
    description: "GA4 analytics setup and reporting dashboards that connect SEO, paid ads, leads, conversions, and business decisions in one clean view.",
    h1: "Analytics & GA4 Reporting - Turn Data Into Decisions",
    label: "Analytics",
    eyebrow: "GA4, Search Console, paid media data, and decision-ready dashboards",
    image: "/assets/services/analytics-reporting-ga4.webp",
    imageAlt: "Branded GA4 analytics dashboard showing KPI tracking, Looker reporting and Search Console insights",
    highlights: [
      { value: "GA4", label: "event and conversion review" },
      { value: "Looker", label: "dashboard-ready reporting" },
      { value: "KPI", label: "definitions tied to action" }
    ],
    problem: "Marketing decisions become slow when data is scattered or tracking is unclear. I clean up reporting so SEO, ads, leads, and conversions are easier to understand.",
    process: ["Measurement audit", "GA4 event review", "Search Console review", "Ad platform mapping", "Dashboard planning", "Monthly insights"],
    deliverables: ["GA4 setup notes", "Conversion review", "Looker Studio dashboard", "KPI definitions", "Monthly report", "Action list"],
    caseStudy: "Created reporting systems that helped clients understand what changed, why it mattered, and what action should happen next.",
    whoFor: ["Founders", "Marketing managers", "SEO teams", "Paid ads teams needing clean reporting"],
    faqs: [
      { question: "Can you set up GA4?", answer: "Yes. I can review or set up GA4 events, conversions, and reporting structure." },
      { question: "Do you build Looker Studio dashboards?", answer: "Yes. I build dashboards that are simple enough for decisions, not just decoration." },
      { question: "What reports do clients need?", answer: "Most clients need traffic, leads, conversions, source quality, ranking movement, and action recommendations." },
      { question: "Why is GA4 showing different numbers than other tools?", answer: "GA4 uses different attribution, event models, consent behavior, and sampling rules, so it should be interpreted with context rather than compared blindly." },
      { question: "Which conversions should be tracked?", answer: "Important conversions include forms, calls, WhatsApp clicks, bookings, purchases, newsletter signups, and other actions that represent real business value." },
      { question: "Can you connect SEO and ads reporting?", answer: "Yes. I connect GA4, Search Console, Google Ads, Meta Ads, and Looker Studio so SEO and paid performance can be reviewed together." }
    ],
    related: ["google-ads-management-india", "seo-consultant-delhi"]
  },
  {
    slug: "web-design-ui-ux-delhi",
    title: "SEO-Friendly Web Design Delhi | Suraj Chandravanshi",
    description: "SEO-friendly web design and UI/UX improvements for Delhi and global brands focused on speed, clarity, conversion paths, and search visibility.",
    h1: "Web & UI/UX Design Delhi - Built for SEO and Conversions",
    label: "Web Design",
    eyebrow: "Fast pages, clear journeys, Core Web Vitals, and conversion-focused UX",
    image: "/assets/services/web-design-ui-ux-delhi.webp",
    imageAlt: "Branded web design dashboard showing Core Web Vitals, UX audit and conversion paths",
    highlights: [
      { value: "CWV", label: "speed and stability review" },
      { value: "UX", label: "journey and clarity audit" },
      { value: "SEO", label: "heading and link architecture" }
    ],
    problem: "A website should look clear, load fast, guide users, and make search engines understand the offer. I improve structure, UX, content hierarchy, and conversion paths together.",
    process: ["Page structure review", "UX audit", "SEO content hierarchy", "Landing page planning", "Core Web Vitals review", "Conversion recommendations"],
    deliverables: ["UX audit", "Page structure notes", "SEO heading plan", "Landing page wireframe", "CRO recommendations", "Speed improvement list"],
    caseStudy: "Improved portfolio and landing page clarity by treating the website as a growth asset, not just a visual project.",
    whoFor: ["Personal brands", "Service businesses", "Landing pages", "Websites that need SEO and conversion clarity"],
    faqs: [
      { question: "Do you design with SEO in mind?", answer: "Yes. Page structure, headings, speed, internal links, and conversion paths are planned together." },
      { question: "Can you improve existing pages?", answer: "Yes. I can audit and improve existing landing pages without rebuilding everything." },
      { question: "Do you focus on Core Web Vitals?", answer: "Yes. Speed, layout stability, and responsive UX are part of the review." },
      { question: "What makes a website SEO-friendly?", answer: "A strong website has crawlable pages, clear headings, fast loading, useful content, internal links, image alt text, schema, and obvious conversion paths." },
      { question: "Can design changes improve conversions?", answer: "Yes. Better layout, clearer CTAs, stronger proof, readable copy, and fewer distractions can help visitors take the next step." },
      { question: "Do you design landing pages for ads and SEO?", answer: "Yes. I plan pages around search intent, ad message match, proof, trust signals, and a clear action for the visitor." }
    ],
    related: ["seo-consultant-delhi", "analytics-reporting-ga4"]
  }
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
