"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { JetlinerVector } from "./MonumentVectors";

/**
 * Scroll-driven horizontal aviation corridor between sections.
 * As the user scrolls, the jetliner glides across the dotted runway leaving a #fe0000 contrail.
 */
export function FlightCorridorDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "end 0.15"],
  });

  const left = useTransform(scrollYProgress, [0, 1], ["6%", "92%"]);
  const trailWidth = useTransform(scrollYProgress, [0, 1], ["6%", "92%"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-b border-black/10 bg-[#faf8f6] py-5"
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 md:px-10">
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]">
          DEL · IND
        </span>

        <div className="relative flex h-6 flex-1 items-center">
          {/* Dashed flight track */}
          <div className="h-px w-full border-t border-dashed border-black/20" />
          {/* Active crimson contrail */}
          <motion.div
            style={{ width: trailWidth }}
            className="absolute left-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#fe0000]/65 to-[#fe0000]"
          />
          {/* Scroll-driven Jetliner */}
          <motion.div
            style={{ left }}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#110c0c]"
          >
            <JetlinerVector className="h-5 w-5 drop-shadow-sm" accent="#fe0000" />
          </motion.div>
        </div>

        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#fe0000]">
          PAN-INDIA AIR PASS
        </span>
      </div>
    </div>
  );
}
