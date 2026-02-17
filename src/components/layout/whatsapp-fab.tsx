"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-7 right-7 z-50 w-[60px] h-[60px] bg-whatsapp rounded-full flex items-center justify-center text-white shadow-[0_6px_24px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_8px_32px_rgba(37,211,102,0.5)]"
    >
      <span className="absolute inset-[-4px] rounded-full border-2 border-whatsapp/40 animate-[pulse-ring_2s_infinite]" />
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
