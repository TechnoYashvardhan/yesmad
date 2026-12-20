"use client";

import React from "react";
import { Ticker } from "@/components/motion-plus";

const PRIMARY_ITEMS = [
  "The Art of Travelling",
  "YESMAD INDIA",
  "INAUGURAL SEASON · SPRING 2027",
  "UDAIPUR · 24.58° N",
  "LEH-LADAKH · 34.15° N",
  "ALLEPPEY · 09.49° N",
  "JAIPUR · 26.91° N",
];

const SECONDARY_ITEMS = [
  "PRIVATE SHIKARAS",
  "HIMALAYAN GOMPAS",
  "MALABAR BACKWATERS",
  "ROYAL STEPWELLS",
  "CURATED RAIL & AIR PASSES",
  "FOUNDING COLLECTOR ACCESS",
];

export function VelocityTicker() {
  return (
    <section aria-label="Inaugural circuits marquee" className="relative z-10">
      {/* Bold Signal Crimson Band */}
      <div className="border-y border-[#fe0000] bg-[#fe0000] py-3.5 text-white">
        <Ticker
          items={PRIMARY_ITEMS}
          baseVelocity={2.1}
          itemClassName="font-sans text-xs font-semibold tracking-[0.22em] uppercase md:text-sm"
          separator={
            <span className="mx-7 inline-block font-serif text-base italic opacity-80">
              ✦
            </span>
          }
        />
      </div>

      {/* Warm Ivory-Sand Editorial Sub-band */}
      <div className="border-b border-black/10 bg-[#FDF5E8] py-2.5 text-[#8E5605]">
        <Ticker
          items={SECONDARY_ITEMS}
          baseVelocity={1.6}
          reverse
          itemClassName="font-mono text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8E5605]"
          separator={
            <span className="mx-7 inline-block h-1.5 w-1.5 rounded-full bg-[#E88B00]" />
          }
        />
      </div>
    </section>
  );
}
