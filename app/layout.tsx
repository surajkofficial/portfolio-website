import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import site from "@/data/site.json";
import { canonicalUrl, organizationJsonLd, pageSeo, seoDefaults, websiteJsonLd } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#F9F8F3",
  width: "device-width",
  initialScale: 1
};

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
  const organization = organizationJsonLd();
  const website = websiteJsonLd();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Root layout applies fonts across all App Router pages; avoids Next 14.2 next/font regex crash on variable Google font URLs. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="google-site-verification" content="MzW8iqA1x4RwJ03lae33_gTV6SI6PbHdb5fRK1yyRFA" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body className="bg-bg text-primary antialiased">
        <div className="paper-grain" aria-hidden="true" />
        <ScrollProgress />
        <a className="skip-link" href="#main">Skip to main content</a>
        <Navbar />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
