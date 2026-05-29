import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { MainContent } from "@/components/about/MainContent";
import { Sidebar } from "@/components/about/Sidebar";
import { Button } from "@/components/ui/Button";
import site from "@/data/site.json";
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, pageSeo, seoDefaults } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: pageSeo.about.title },
  description: pageSeo.about.description,
  alternates: {
    canonical: canonicalUrl(pageSeo.about.path),
    languages: languageAlternates("/about")
  },
  openGraph: {
    type: "profile",
    url: canonicalUrl(pageSeo.about.path),
    title: pageSeo.about.title,
    description: pageSeo.about.description,
    images: [{ url: seoDefaults.defaultImage, width: 1200, height: 630, alt: site.name }]
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.about.title,
    description: pageSeo.about.description,
    images: [seoDefaults.defaultImage]
  }
};

export default function AboutPage() {
  const aboutPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${canonicalUrl("/about")}#aboutpage`,
    name: pageSeo.about.title,
    description: pageSeo.about.description,
    url: canonicalUrl("/about"),
    mainEntity: { "@id": seoDefaults.authorId },
    inLanguage: "en-IN"
  };
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" }
  ]);

  return (
    <>
      <AboutHero />
      <section className="site-container grid gap-10 py-16 lg:grid-cols-[300px_minmax(0,1fr)]">
        <Sidebar />
        <MainContent />
      </section>
      <section className="bg-blue py-10 text-white">
        <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h2 className="font-jakarta text-3xl font-extrabold">Ready to work together?</h2>
          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${site.email}`} variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">Email Me</Button>
            <Button href={site.whatsapp} variant="secondary" className="border-white bg-white text-blue hover:bg-white/90">WhatsApp</Button>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
