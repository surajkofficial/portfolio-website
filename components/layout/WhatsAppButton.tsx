import { MessageCircle } from "lucide-react";
import site from "@/data/site.json";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Suraj on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.32)] transition hover:-translate-y-1 sm:w-auto sm:px-5"
    >
      <MessageCircle size={22} />
      <span className="ml-2 hidden text-sm font-extrabold sm:inline">WhatsApp</span>
    </a>
  );
}
