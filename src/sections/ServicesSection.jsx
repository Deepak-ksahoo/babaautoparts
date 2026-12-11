import React from "react";
import { Wrench } from "lucide-react";
import { majorServices } from "../data/servicesData";
import { garageInfo } from "../data/garageInfo";

export default function ServicesSection() {
  return (
    <section id="services" className="py-10 sm:py-14 bg-zinc-900/30 border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-7">
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Garage Services <span className="text-amber-400 font-bold text-base sm:text-lg">(ଗ୍ୟାରେଜ୍ ସେବା)</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Experienced mechanics ଦ୍ଵାରା Bike ଓ Scooty ର fast servicing ଓ repairing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Real Shop Photo Card */}
          <div className="lg:col-span-5">
            <div className="relative h-full rounded-2xl bg-zinc-900 border border-zinc-800 p-2 overflow-hidden">
              <div className="relative h-72 sm:h-80 lg:h-full min-h-[280px] w-full overflow-hidden rounded-xl">
                <img
                  src={garageInfo.shopPhoto}
                  alt={garageInfo.fullShopName}
                  className="w-full h-full object-cover object-center brightness-[1.06] contrast-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-sm font-black text-white">
                    {garageInfo.fullShopName}
                  </p>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">
                    {garageInfo.timingsShort}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Major Service Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {majorServices.map((srv) => (
              <div
                key={srv.id}
                className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-5 flex flex-col justify-between space-y-2.5"
              >
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{srv.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {srv.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
