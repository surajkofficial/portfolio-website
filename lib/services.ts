export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  label: string;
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
    title: "SEO Consultant Delhi | Freelance SEO Expert India — Suraj Chandravanshi",
    description: "Hire a freelance SEO consultant in Delhi for technical SEO, keyword strategy, content planning, and organic growth across India and global markets.",
    h1: "SEO Consultant in Delhi — Organic Growth That Compounds",
    label: "SEO Consulting",
    problem: "Most websites do not lose rankings because of one mistake. They lose because technical issues, weak content structure, unclear search intent, and missing authority signals compound over time. I fix the foundation first, then build a search strategy that can grow month after month.",
    process: ["Technical SEO audit", "Keyword and intent mapping", "Competitor gap analysis", "On-page optimisation", "Content architecture", "Reporting and iteration"],
    deliverables: ["Technical SEO audit", "Keyword map", "Page-level recommendations", "Content brief system", "Internal link plan", "Monthly performance report"],
    caseStudy: "+340% organic traffic growth for an e-commerce brand after technical cleanup, content depth improvements, and stronger internal linking.",
    whoFor: ["E-commerce brands", "B2B service companies", "Local businesses in Delhi", "Founders who need direct SEO execution"],
    faqs: [
      { question: "Do you handle technical SEO and content together?", answer: "Yes. I connect technical fixes, keyword mapping, content planning, and reporting so organic growth has a clear system." },
      { question: "How long does SEO take?", answer: "Most projects show early ranking movement in 60-90 days. Bigger traffic growth usually needs 4-6 months of consistent execution." },
      { question: "Can you work with clients outside India?", answer: "Yes. I work remotely and am open to clients in Germany, Australia, UAE, and other English-speaking markets." }
    ],
    related: ["content-strategy-seo", "analytics-reporting-ga4"]
  },
  {
    slug: "google-ads-management-india",
    title: "Google Ads Management India | PPC Expert Delhi — Suraj Chandravanshi",
    description: "Google Ads management for Indian and global brands focused on cleaner tracking, stronger lead quality, lower CPA, and profitable campaign decisions.",
    h1: "Google Ads Management in India — ROAS-Focused, Data-Backed",
    label: "Google Ads",
    problem: "Google Ads waste happens when campaigns are built around clicks instead of qualified demand. I rebuild structure, intent, keywords, copy, negatives, landing page fit, and reporting so every rupee has a clear job.",
    process: ["Account audit", "Conversion tracking review", "Keyword and match type cleanup", "Ad copy testing", "Negative keyword expansion", "Weekly optimisation"],
    deliverables: ["Campaign restructure", "Search term review", "Ad copy variants", "Negative keyword list", "Landing page notes", "CPA and ROAS reporting"],
    caseStudy: "-38% CPA and 4.2x ROAS for a B2B services campaign after restructuring search campaigns and improving lead quality.",
    whoFor: ["Lead generation teams", "B2B service brands", "Local businesses", "Founders spending on ads without clear reporting"],
    faqs: [
      { question: "Can you reduce wasted Google Ads spend?", answer: "Yes. I review search terms, match types, conversion actions, landing pages, and lead quality before scaling budgets." },
      { question: "Do you manage reporting?", answer: "Yes. I build simple reporting around CPA, ROAS, lead quality, and conversion trends." },
      { question: "Do you work with small budgets?", answer: "Yes, if the offer, tracking, and landing page are strong enough to test responsibly." }
    ],
    related: ["analytics-reporting-ga4", "seo-consultant-delhi"]
  },
  {
    slug: "meta-ads-facebook-instagram",
    title: "Meta Ads Expert India | Facebook & Instagram Ads — Suraj Chandravanshi",
    description: "Meta Ads management for Facebook and Instagram campaigns built around creative testing, audience clarity, landing page fit, and measurable growth.",
    h1: "Meta Ads Management — Facebook & Instagram Campaigns That Convert",
    label: "Meta Ads",
    problem: "Meta Ads fail when creative, offer, audience, and landing page do not speak the same language. I focus on the full path from scroll-stopping hook to measurable conversion.",
    process: ["Offer and audience review", "Creative angle planning", "Campaign setup", "A/B testing", "Budget allocation", "Performance reporting"],
    deliverables: ["Campaign structure", "Creative testing plan", "Audience notes", "Copy angles", "Weekly optimisation", "Performance summary"],
    caseStudy: "Improved campaign clarity and reduced wasted spend by reviewing hooks, promise, audience fit, and landing page match before scaling.",
    whoFor: ["D2C brands", "Lifestyle products", "Service businesses", "Teams that need structured creative testing"],
    faqs: [
      { question: "Do you create Meta Ads strategy or only setup?", answer: "I handle strategy, structure, creative angle planning, testing, and performance review." },
      { question: "What matters most in Meta Ads?", answer: "Creative quality, offer clarity, and landing page match usually matter more than complex targeting." },
      { question: "Can Meta Ads work with SEO?", answer: "Yes. Paid social can test hooks and messages that later improve SEO content and landing pages." }
    ],
    related: ["social-media-marketing", "content-strategy-seo"]
  },
  {
    slug: "content-strategy-seo",
    title: "SEO Content Strategy India | Content Marketing Expert — Suraj Chandravanshi",
    description: "SEO content strategy for brands that need topic clusters, content briefs, editorial systems, internal links, and conversion-focused organic growth.",
    h1: "SEO Content Strategy — Editorial Systems That Rank and Convert",
    label: "Content Strategy",
    problem: "Publishing more content does not guarantee growth. I build content systems around search intent, topic depth, E-E-A-T, internal links, and conversion goals.",
    process: ["Audience and offer review", "Topic cluster planning", "Keyword mapping", "Content brief creation", "Publishing workflow", "Performance refreshes"],
    deliverables: ["Content calendar", "SEO briefs", "Topic clusters", "Internal link map", "Refresh list", "Performance report"],
    caseStudy: "Built content briefs and internal link systems that helped priority pages become easier for Google and buyers to understand.",
    whoFor: ["SEO-led brands", "Founders building topical authority", "Blogs with low traffic", "Teams needing an editorial system"],
    faqs: [
      { question: "Do you write content?", answer: "I can write, brief, edit, or build the editorial system depending on the project scope." },
      { question: "What is a topic cluster?", answer: "A topic cluster connects one main page with supporting articles so Google understands topical authority." },
      { question: "Can AI help content strategy?", answer: "Yes, but only when human strategy, examples, and final editorial judgment stay in control." }
    ],
    related: ["seo-consultant-delhi", "social-media-marketing"]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing Delhi | Organic Social Expert — Suraj Chandravanshi",
    description: "Organic social media marketing for LinkedIn, Instagram, and Facebook with content calendars, brand voice, community habits, and consistent growth.",
    h1: "Social Media Marketing — Consistent Growth Without the Noise",
    label: "Social Media",
    problem: "Social media becomes noisy when there is no system. I build repeatable content calendars, brand voice, posting rhythm, and engagement habits that make consistency realistic.",
    process: ["Brand voice review", "Content pillar planning", "Calendar creation", "Creative direction", "Publishing rhythm", "Engagement review"],
    deliverables: ["Monthly content calendar", "Post ideas", "Caption direction", "Creative notes", "Platform recommendations", "Performance notes"],
    caseStudy: "Built a LinkedIn content rhythm around real work, useful lessons, and repeatable weekly drafting habits.",
    whoFor: ["Founders", "Freelancers", "Service brands", "Teams needing consistent organic publishing"],
    faqs: [
      { question: "Which platforms do you support?", answer: "LinkedIn, Instagram, and Facebook are the main platforms I support for organic social systems." },
      { question: "Do you create a content calendar?", answer: "Yes. I structure content pillars, weekly ideas, and publishing rhythm." },
      { question: "Can social media support SEO?", answer: "Yes. Strong social content can build trust, distribute articles, and reveal topics your audience cares about." }
    ],
    related: ["content-strategy-seo", "meta-ads-facebook-instagram"]
  },
  {
    slug: "analytics-reporting-ga4",
    title: "GA4 Analytics Setup India | Reporting Expert Delhi — Suraj Chandravanshi",
    description: "GA4 analytics setup and reporting dashboards that connect SEO, paid ads, leads, conversions, and business decisions in one clean view.",
    h1: "Analytics & GA4 Reporting — Turn Data Into Decisions",
    label: "Analytics",
    problem: "Marketing decisions become slow when data is scattered or tracking is unclear. I clean up reporting so SEO, ads, leads, and conversions are easier to understand.",
    process: ["Measurement audit", "GA4 event review", "Search Console review", "Ad platform mapping", "Dashboard planning", "Monthly insights"],
    deliverables: ["GA4 setup notes", "Conversion review", "Looker Studio dashboard", "KPI definitions", "Monthly report", "Action list"],
    caseStudy: "Created reporting systems that helped clients understand what changed, why it mattered, and what action should happen next.",
    whoFor: ["Founders", "Marketing managers", "SEO teams", "Paid ads teams needing clean reporting"],
    faqs: [
      { question: "Can you set up GA4?", answer: "Yes. I can review or set up GA4 events, conversions, and reporting structure." },
      { question: "Do you build Looker Studio dashboards?", answer: "Yes. I build dashboards that are simple enough for decisions, not just decoration." },
      { question: "What reports do clients need?", answer: "Most clients need traffic, leads, conversions, source quality, ranking movement, and action recommendations." }
    ],
    related: ["google-ads-management-india", "seo-consultant-delhi"]
  },
  {
    slug: "web-design-ui-ux-delhi",
    title: "SEO-Friendly Web Design Delhi | UI/UX Expert — Suraj Chandravanshi",
    description: "SEO-friendly web design and UI/UX improvements for Delhi and global brands focused on speed, clarity, conversion paths, and search visibility.",
    h1: "Web & UI/UX Design Delhi — Built for SEO and Conversions",
    label: "Web Design",
    problem: "A website should look clear, load fast, guide users, and make search engines understand the offer. I improve structure, UX, content hierarchy, and conversion paths together.",
    process: ["Page structure review", "UX audit", "SEO content hierarchy", "Landing page planning", "Core Web Vitals review", "Conversion recommendations"],
    deliverables: ["UX audit", "Page structure notes", "SEO heading plan", "Landing page wireframe", "CRO recommendations", "Speed improvement list"],
    caseStudy: "Improved portfolio and landing page clarity by treating the website as a growth asset, not just a visual project.",
    whoFor: ["Personal brands", "Service businesses", "Landing pages", "Websites that need SEO and conversion clarity"],
    faqs: [
      { question: "Do you design with SEO in mind?", answer: "Yes. Page structure, headings, speed, internal links, and conversion paths are planned together." },
      { question: "Can you improve existing pages?", answer: "Yes. I can audit and improve existing landing pages without rebuilding everything." },
      { question: "Do you focus on Core Web Vitals?", answer: "Yes. Speed, layout stability, and responsive UX are part of the review." }
    ],
    related: ["seo-consultant-delhi", "analytics-reporting-ga4"]
  }
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
