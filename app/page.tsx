import { AboutSnapshot } from "@/components/home/AboutSnapshot";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Skills } from "@/components/home/Skills";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { Work } from "@/components/home/Work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Work />
      <Services />
      <Experience />
      <Skills />
      <Testimonials />
      <AboutSnapshot />
      <Contact />
    </>
  );
}
