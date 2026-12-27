import Image from "next/image";
import { Download, Globe, Linkedin, Mail, Phone, Youtube } from "lucide-react";
import { Button } from "@/components/ui/Button";
import site from "@/data/site.json";

export function Sidebar() {
  return (
    <aside className="card-subtle top-24 h-fit p-6 lg:sticky">
      <Image
        src="/assets/surajjkofficial-png.png"
        alt="Suraj Kumar Chandravanshi"
        width={96}
        height={96}
        className="h-20 w-20 rounded-full border border-border object-cover object-[center_18%]"
      />
      <h2 className="mt-4 font-serif text-2xl font-medium text-primary">{site.name}</h2>
      <p className="mt-1 text-sm text-secondary">{site.title}</p>

      <div className="my-5 h-px bg-border" />

      <div className="grid gap-3 break-words text-sm text-secondary">
        <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition-colors hover:text-primary">
          <Mail size={15} aria-hidden="true" className="shrink-0 text-accent" />
          <span className="min-w-0 truncate">{site.email}</span>
        </a>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-primary">
          <Phone size={15} aria-hidden="true" className="shrink-0 text-accent" />
          <span>{site.phone}</span>
        </a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-primary">
          <Linkedin size={15} aria-hidden="true" className="shrink-0 text-accent" />
          <span>linkedin.com/in/surajkofficial</span>
        </a>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-primary">
          <Youtube size={15} aria-hidden="true" className="shrink-0 text-accent" />
          <span>youtube.com/@Wrldfact</span>
        </a>
        <a href={site.url} className="flex items-center gap-2.5 transition-colors hover:text-primary">
          <Globe size={15} aria-hidden="true" className="shrink-0 text-accent" />
          <span>surajkchandravanshi.vercel.app</span>
        </a>
      </div>

      <div className="my-5 h-px bg-border" />

      <p className="text-sm font-semibold text-primary">Delhi, India · Open to relocation</p>
      <div className="mt-3 grid gap-1.5 text-sm text-secondary">
        <span>Hindi — Native</span>
        <span>English — Professional</span>
        <span>German — A1 (Learning)</span>
      </div>

      <Button href={site.cv} className="mt-6 w-full">
        <Download size={15} aria-hidden="true" /> Download CV
      </Button>
    </aside>
  );
}
