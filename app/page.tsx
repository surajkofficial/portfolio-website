import dynamic from "next/dynamic";
import { AboutSnapshot } from "@/components/home/AboutSnapshot";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { SeoGrowthBlocks } from "@/components/home/SeoGrowthBlocks";
import { Stats } from "@/components/home/Stats";
import { Work } from "@/components/home/Work";
import { personJsonLd, professionalServiceJsonLd } from "@/lib/seo";

const Skills = dynamic(() => import("@/components/home/Skills").then((module) => module.Skills));
const Testimonials = dynamic(() => import("@/components/home/Testimonials").then((module) => module.Testimonials));

export default function HomePage() {
  const homepageSchema = {
    "@context": "https://schema.org",
    "@graph": [personJsonLd(), professionalServiceJsonLd()]
  };

  return (
    <>
      <Hero />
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
