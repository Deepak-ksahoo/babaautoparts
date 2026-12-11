import React, { useEffect, useRef } from "react";
import { PhoneCall, MessageCircle, ShieldCheck, Clock, MapPin } from "lucide-react";
import { garageInfo } from "../data/garageInfo";

export default function Hero() {
  const videoRef = useRef(null);

  const ensureMuted = () => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    el.volume = 0;
  };

  useEffect(() => {
    ensureMuted();
  }, []);

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Balanced English + Odia Text & Actions */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400" />
            <span>{garageInfo.odiaName}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white leading-[1.2]">
            Genuine Bike{" "}
            <span className="text-amber-400">Spare Parts</span> &amp; Garage Service
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {garageInfo.odiaSubtitle}
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs sm:text-sm text-zinc-200 font-medium">
            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{garageInfo.timingsShort}</span>
          </div>

          {/* Primary Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3 pt-1">
            <a
              href={`tel:${garageInfo.callPhone}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-sm sm:text-base shadow-lg shadow-amber-500/20 transition"
            >
              <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5" />
              Call Now: {garageInfo.callDisplay}
            </a>

            <a
              href={garageInfo.getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-sm sm:text-base transition"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              WhatsApp: {garageInfo.whatsappDisplay}
            </a>
          </div>
        </div>

        {/* Right: Bright, Clear, Normal-Speed Muted Workshop Video Showcase */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-zinc-900 border border-zinc-700/80 overflow-hidden shadow-2xl shadow-amber-500/10">
            {/* Video Frame — No dark overlay hiding the workshop */}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
              <video
                ref={videoRef}
                poster={garageInfo.shopPhoto}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                onLoadedMetadata={ensureMuted}
                onVolumeChange={ensureMuted}
                className="w-full h-full object-cover object-center scale-[1.12] brightness-[1.06] contrast-[1.04]"
              >
                <source src={garageInfo.heroVideo} type="video/mp4" />
              </video>
            </div>

            {/* Clean Info Strip Below Video */}
            <div className="px-4 py-3 bg-zinc-900/95 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-amber-400">
                {garageInfo.fullShopName} • Workshop Tour
              </span>
              <a
                href={garageInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:underline font-semibold"
              >
                <MapPin className="w-3.5 h-3.5" />
                {garageInfo.shortAddress} (Google Map)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
