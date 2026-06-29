"use client";

import { motion } from "framer-motion";
import { marqueeItems } from "@/lib/data";

const allItems = [...marqueeItems, ...marqueeItems];

function MarqueeRow({ reverse = false, items }: { reverse?: boolean; items: string[] }) {
  return (
    <div className={`flex overflow-hidden py-3 marquee-container`}>
      <div
        className={`flex gap-8 whitespace-nowrap ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        aria-hidden="true"
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 text-sm font-mono font-medium uppercase tracking-[0.15em] text-white/25 hover:text-white/60 transition-colors cursor-default"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF]/50 flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section className="relative overflow-hidden py-4 bg-[#0D1117] border-y border-white/[0.04]">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0D1117] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0D1117] to-transparent z-10 pointer-events-none" />

      <MarqueeRow items={allItems} />
      <MarqueeRow items={[...allItems].reverse()} reverse />
    </section>
  );
}
