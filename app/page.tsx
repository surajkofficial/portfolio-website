import { AboutSnapshot } from "@/components/home/AboutSnapshot";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { Services } from "@/components/home/Services";
import { SeoGrowthBlocks } from "@/components/home/SeoGrowthBlocks";
import { Skills } from "@/components/home/Skills";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { Work } from "@/components/home/Work";
import { personJsonLd, professionalServiceJsonLd } from "@/lib/seo";

export default function HomePage() {
  const homepageSchema = {
    "@context": "https://schema.org",
    "@graph": [personJsonLd(), professionalServiceJsonLd()]
  };

  return (
    <>
      <Hero />
      <MarqueeBand />
      <Stats />
      <Work />
      <Services />
      <SeoGrowthBlocks />
      <Experience />
      <Skills />
      <Testimonials />
      <AboutSnapshot />
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }} />
    </>
  );
}
