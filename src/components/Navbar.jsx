import React, { useState } from "react";
import { Wrench, PhoneCall, MessageCircle, Menu, X } from "lucide-react";
import { garageInfo } from "../data/garageInfo";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Spare Parts", href: "#parts" },
    { label: "Garage Service", href: "#services" },
    { label: "Location & Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 shrink-0 rounded-xl bg-amber-500 flex items-center justify-center text-zinc-950">
            <Wrench className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="min-w-0">
            <span className="text-base sm:text-lg font-black tracking-tight text-white block leading-tight truncate">
              {garageInfo.shopName}
            </span>
            <span className="text-[11px] text-amber-400 font-semibold block truncate">
              Bike Garage &amp; Genuine Spares
            </span>
          </div>
        </a>

        {/* Tablet & Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Call + WhatsApp */}
        <div className="hidden sm:flex items-center gap-2">
          <a
            href={`tel:${garageInfo.callPhone}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs sm:text-sm transition whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4" />
            Call: {garageInfo.callDisplay}
          </a>
          <a
            href={garageInfo.getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-xs sm:text-sm transition whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Buttons */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={`tel:${garageInfo.callPhone}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 text-zinc-950 font-extrabold text-xs"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Call
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg text-zinc-300 hover:bg-zinc-900"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 px-2 rounded-lg text-zinc-200 hover:bg-zinc-800 hover:text-amber-400 font-medium text-sm"
            >
              {link.label}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <a
              href={`tel:${garageInfo.callPhone}`}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-extrabold text-xs"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Call: {garageInfo.callDisplay}
            </a>
            <a
              href={garageInfo.getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WA: {garageInfo.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
