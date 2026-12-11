import React from "react";
import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { garageInfo } from "../data/garageInfo";

export default function Footer() {
  return (
    <footer id="contact" className="bg-zinc-950 border-t border-zinc-800 pt-10 pb-24 sm:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-8 border-b border-zinc-800/80">
        {/* Shop Name */}
        <div>
          <h3 className="text-lg font-black text-white">
            {garageInfo.fullShopName}
          </h3>
          <p className="text-xs text-amber-400 font-semibold mt-1">
            {garageInfo.odiaName}
          </p>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2">
            {garageInfo.brandsLine} — Genuine Spare Parts &amp; Repairing.
          </p>
        </div>

        {/* Timings & Location */}
        <div className="space-y-3 text-sm text-zinc-300">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{garageInfo.timings}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs sm:text-sm">{garageInfo.address}</span>
              {garageInfo.googleMapsUrl && (
                <a
                  href={garageInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-xs font-bold text-sky-300 transition"
                >
                  Open Google Map <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Call & WhatsApp Only (No Email) */}
        <div className="space-y-2.5 text-sm">
          <a
            href={`tel:${garageInfo.callPhone}`}
            className="flex items-center gap-2 text-zinc-200 hover:text-amber-400 font-bold"
          >
            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
            Call Now: {garageInfo.callDisplay}
          </a>
          <a
            href={garageInfo.getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-emerald-300 hover:text-emerald-200 font-bold"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            WhatsApp Only: {garageInfo.whatsappDisplay}
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 text-center sm:text-left text-xs text-zinc-500">
        © {new Date().getFullYear()} {garageInfo.fullShopName}.
      </div>
    </footer>
  );
}
