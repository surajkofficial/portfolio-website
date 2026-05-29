import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import site from "@/data/site.json";
import { canonicalUrl, organizationJsonLd, pageSeo, seoDefaults } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageSeo.home.title,
    template: "%s | Suraj Kumar Chandravanshi"
  },
  description: pageSeo.home.description,
  alternates: {
    canonical: canonicalUrl(pageSeo.home.path)
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: canonicalUrl(pageSeo.home.path),
    title: pageSeo.home.title,
    description: pageSeo.home.description,
    images: [{ url: seoDefaults.defaultImage, width: 1200, height: 630, alt: "Suraj Kumar Chandravanshi" }]
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.home.title,
    description: pageSeo.home.description,
    images: [seoDefaults.defaultImage]
  },
  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const services = ["SEO", "Google Ads", "Meta Ads", "Content Strategy", "Social Media Marketing", "Analytics & Reporting", "Web & UI/UX Design"];
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/about#person`,
    name: site.name,
    alternateName: site.shortName,
    jobTitle: "Freelance SEO Expert & Digital Marketing Specialist",
    url: site.url,
    image: `${site.url}${site.image}`,
    email: site.email,
    telephone: "+919873922652",
    sameAs: [site.linkedin, site.instagram, site.twitter, site.reddit].filter(Boolean),
    knowsAbout: ["SEO", "Technical SEO", "Google Ads", "Meta Ads", "Content Strategy", "Social Media Marketing", "WordPress", "GA4", "Ahrefs", "SEMrush", "Looker Studio", "Core Web Vitals", "Link Building", "E-E-A-T"],
    knowsLanguage: ["Hindi", "English", "German"],
    areaServed: ["India", "Germany", "Australia", "UAE"],
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" }
  };
  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#seo-digital-marketing-services`,
    name: "Suraj Kumar Chandravanshi — SEO & Digital Marketing Services",
    url: site.url,
    image: seoDefaults.defaultImage,
    email: site.email,
    telephone: "+919873922652",
    provider: { "@id": `${site.url}/about#person` },
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "United Arab Emirates" }
    ],
    serviceType: services,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO and Digital Marketing Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
          provider: { "@id": `${site.url}/about#person` }
        }
      }))
    }
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": seoDefaults.websiteId,
    name: site.name,
    url: site.url,
    description: "Freelance SEO, digital marketing, and Growth Logs by Suraj Kumar Chandravanshi.",
    publisher: { "@id": seoDefaults.organizationId },
    inLanguage: "en-IN"
  };
  const organization = organizationJsonLd();

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
