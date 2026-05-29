"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import site from "@/data/site.json";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="section-padding site-container" aria-labelledby="contact-title">
      <Reveal className="max-w-3xl">
        <p className="label">Contact</p>
        <h2 id="contact-title" className="heading-section mt-3 text-4xl md:text-5xl">Hire a Freelance SEO Expert in Delhi — Let&apos;s Talk</h2>
        <p className="mt-4 text-lg text-secondary">Whether you need a full SEO strategy, a paid ads overhaul, or a long-term growth partner — I&apos;d like to hear what you&apos;re working on.</p>
      </Reveal>
      <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="grid gap-4">
          <a className="card flex items-center gap-4 p-5" href={`mailto:${site.email}`}><Mail className="text-blue" /><span><strong className="block">Email</strong><span className="text-secondary">{site.email}</span></span></a>
          <a className="card flex items-center gap-4 p-5" href={site.whatsapp}><MessageCircle className="text-green" /><span><strong className="block">WhatsApp</strong><span className="text-secondary">{site.phone}</span></span></a>
          <a className="card flex items-center gap-4 p-5" href={site.linkedin}><Linkedin className="text-blue" /><span><strong className="block">LinkedIn</strong><span className="text-secondary">linkedin.com/in/surajkofficial</span></span></a>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card grid gap-5 p-6 md:p-8">
            <div>
              <h3 className="font-jakarta text-2xl font-extrabold">Send a message</h3>
              <p className="text-secondary">I respond within 24 hours on working days.</p>
            </div>
            <label className="grid gap-2 font-semibold">Name<input required className="rounded-lg border border-border px-4 py-3" name="name" /></label>
            <label className="grid gap-2 font-semibold">Email<input required type="email" className="rounded-lg border border-border px-4 py-3" name="email" /></label>
            <label className="grid gap-2 font-semibold">Message<textarea required rows={5} className="rounded-lg border border-border px-4 py-3" name="message" /></label>
            {sent ? <p className="flex items-center gap-2 rounded-lg bg-[#e6f4ea] p-3 font-bold text-green"><CheckCircle2 size={18} /> Message sent! I&apos;ll be in touch.</p> : null}
            <Button href="#" onClick={(event) => { event.preventDefault(); const form = (event.currentTarget as HTMLAnchorElement).closest("form"); form?.requestSubmit(); }}>Send Message</Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
