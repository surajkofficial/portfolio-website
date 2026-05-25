import Image from "next/image";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import site from "@/data/site.json";

export function Sidebar() {
  return (
    <aside className="card top-24 h-fit p-6 lg:sticky">
      <Image src="/assets/surajjkofficial-png.png" alt="Suraj Kumar Chandravanshi" width={96} height={96} className="h-20 w-20 rounded-full object-cover object-[center_18%]" />
      <h2 className="mt-4 font-jakarta text-xl font-extrabold">{site.name}</h2>
      <p className="text-sm text-secondary">{site.title}</p>
      <div className="my-5 h-px bg-border" />
      <div className="grid gap-3 break-words text-sm text-secondary">
        <a href={`mailto:${site.email}`}>📧 {site.email}</a>
        <a href={site.whatsapp}>📱 {site.phone}</a>
        <a href={site.linkedin}>💼 linkedin.com/in/surajkofficial</a>
        <a href={site.url}>🌐 surajkchandravanshi.vercel.app</a>
      </div>
      <div className="my-5 h-px bg-border" />
      <p className="text-sm font-semibold text-primary">Delhi, India · Open to relocation</p>
      <div className="mt-4 grid gap-2 text-sm text-secondary">
        <span>Hindi — Native</span>
        <span>English — Professional</span>
        <span>German — A1 (Learning)</span>
      </div>
      <Button href={site.cv} className="mt-6 w-full">Download CV <Download size={16} /></Button>
    </aside>
  );
}
