"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import site from "@/data/site.json";

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Suraj on WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-[#111110]/15 bg-[#111110] text-[#f9f8f3] shadow-card-hover transition-all duration-300 hover:border-accent hover:bg-accent sm:w-auto sm:px-5 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
