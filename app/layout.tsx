import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import site from "@/data/site.json";
import { languageAlternates } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Suraj Kumar Chandravanshi — Freelance SEO Expert | Delhi, India",
    template: "%s | Suraj Kumar Chandravanshi"
  },
  description: "Hire Suraj Kumar Chandravanshi, a freelance SEO expert in Delhi helping brands grow organic traffic, leads, and revenue across India, Germany, UAE, and Australia. Book a strategy call.",
  alternates: {
    canonical: "/",
    languages: languageAlternates("/")
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Suraj Kumar Chandravanshi — Freelance SEO Expert | Delhi, India",
    description: "Hire Suraj Kumar Chandravanshi, a freelance SEO expert in Delhi helping brands grow organic traffic, leads, and revenue across India, Germany, UAE, and Australia.",
    images: [{ url: "/assets/surajjkofficial-png.png", width: 1200, height: 630, alt: "Suraj Kumar Chandravanshi" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Suraj Kumar Chandravanshi — Freelance SEO Expert | Delhi, India",
    description: "Freelance SEO expert in Delhi helping brands grow across India, Germany, UAE, and Australia.",
    images: ["/assets/surajjkofficial-png.png"]
  },
  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/about#person`,
    name: site.name,
    alternateName: site.shortName,
    jobTitle: "Freelance SEO Expert",
    url: site.url,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    image: `${site.url}${site.image}`,
    description: "Delhi-based freelance SEO expert helping brands improve organic visibility, leads, and content performance across India, Germany, UAE, and Australia.",
    knowsAbout: ["SEO", "Google Ads", "Meta Ads", "content strategy", "AI marketing workflows", "technical SEO"],
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Australia" }
    ],
    availableLanguage: ["English", "Hindi"],
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
    sameAs: [site.linkedin, site.instagram]
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: "Freelance SEO, digital marketing, and Growth Logs by Suraj Kumar Chandravanshi.",
    publisher: { "@id": `${site.url}/about#person` },
    inLanguage: "en-IN"
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      </body>
    </html>
  );
}
