import { MessageCircle } from "lucide-react";
import site from "@/data/site.json";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Suraj on WhatsApp"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-[#141413]/15 bg-[#141413] text-[#faf9f5] shadow-card-hover transition-colors duration-200 hover:bg-accent hover:border-accent sm:w-auto sm:px-5"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
