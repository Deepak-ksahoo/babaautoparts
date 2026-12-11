import React from "react";
import { MessageCircle } from "lucide-react";
import { garageInfo } from "../data/garageInfo";

export default function WhatsAppFloat() {
  return (
    <a
      href={garageInfo.getWhatsAppLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp Baba Auto Parts"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold shadow-xl shadow-emerald-500/25 transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 fill-zinc-950" />
      <span className="text-xs sm:text-sm">WhatsApp ({garageInfo.whatsappDisplay})</span>
    </a>
  );
}
