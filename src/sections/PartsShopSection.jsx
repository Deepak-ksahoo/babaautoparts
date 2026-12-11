import React from "react";
import { Cog } from "lucide-react";
import { majorParts } from "../data/partsData";
import { garageInfo } from "../data/garageInfo";

export default function PartsShopSection() {
  return (
    <section id="parts" className="py-10 sm:py-14 border-t border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-7">
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Major Spare Parts <span className="text-amber-400 font-bold text-base sm:text-lg">(ମୁଖ୍ୟ ପାର୍ଟସ୍)</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            {garageInfo.brandsLine} — Original Spare Parts Ready Stock.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {majorParts.map((part) => (
            <div
              key={part.id}
              className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-5 space-y-2.5"
            >
              <div className="w-9 h-9 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center">
                <Cog className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">{part.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {part.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
