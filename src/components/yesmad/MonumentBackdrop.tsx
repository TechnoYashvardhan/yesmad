"use client";

import React from "react";
import { motion } from "motion/react";
import {
  GatewayOfIndiaVector,
  HawaMahalVector,
  IndiaGateVector,
  LotusTempleVector,
  SunChakraVector,
  TajMahalVector,
} from "./MonumentVectors";

const MONUMENT_PLATES = [
  {
    name: "TAJ MAHAL",
    city: "AGRA",
    accent: "#fe0000",
    tint: "#FFF2F2",
    Icon: TajMahalVector,
  },
  {
    name: "HAWA MAHAL",
    city: "JAIPUR",
    accent: "#D95D39",
    tint: "#FCF0ED",
    Icon: HawaMahalVector,
  },
  {
    name: "INDIA GATE",
    city: "NEW DELHI",
    accent: "#E88B00",
    tint: "#FDF5E8",
    Icon: IndiaGateVector,
  },
  {
    name: "GATEWAY OF INDIA",
    city: "MUMBAI",
    accent: "#0D7C66",
    tint: "#E9F3F1",
    Icon: GatewayOfIndiaVector,
  },
  {
    name: "LOTUS TEMPLE",
    city: "DELHI",
    accent: "#1D4ED8",
    tint: "#EBEFFB",
    Icon: LotusTempleVector,
  },
  {
    name: "KONARK CHAKRA",
    city: "ODISHA",
    accent: "#fe0000",
    tint: "#FFF2F2",
    Icon: SunChakraVector,
  },
];

interface StripProps {
  reverse?: boolean;
  duration?: number;
  offsetClass?: string;
}

function DiagonalStrip({
  reverse = false,
  duration = 46,
  offsetClass = "",
}: StripProps) {
  const renderItems = (copy: number) => (
    <div key={copy} className="flex shrink-0 items-center gap-5 pr-5">
      {MONUMENT_PLATES.map(({ name, city, accent, tint, Icon }, idx) => (
        <div
          key={`${copy}-${name}-${idx}`}
          style={{ backgroundColor: tint }}
          className="flex h-36 w-36 shrink-0 flex-col items-center justify-between rounded-2xl border border-black/[0.08] p-3 shadow-[0_6px_20px_rgba(17,12,12,0.03)]"
        >
          <div className="flex w-full items-center justify-between font-mono text-[8px] tracking-[0.18em] text-[#6b6363]">
            <span>{city}</span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
          <Icon className="h-20 w-20 text-[#110c0c]/75" accent={accent} />
          <span className="font-mono text-[8px] font-medium tracking-[0.16em] text-[#110c0c]/75">
            {name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`w-[220%] overflow-hidden ${offsetClass}`}>
      <motion.div
        className="flex w-max will-change-transform"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {renderItems(0)}
        {renderItems(1)}
      </motion.div>
    </div>
  );
}

/**
 * Architectural background of India's iconic monuments arranged in
 * 45-degree tilted counter-drifting editorial strips, masked softly
 * so foreground typography stays razor-sharp.
 */
export function MonumentBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* 45-Degree Tilted Strips Field */}
      <div className="absolute -top-48 -right-36 flex w-[1350px] -rotate-45 flex-col gap-5 opacity-[0.44] sm:opacity-[0.54] md:-right-24 lg:opacity-[0.62]">
        <DiagonalStrip duration={52} />
        <DiagonalStrip reverse duration={44} />
        <DiagonalStrip duration={58} />
        <DiagonalStrip reverse duration={48} />
      </div>

      {/* Soft Radial & Linear White Editorial Wash so left Hero copy pops cleanly */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/82 to-white/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/65 via-transparent to-white/85" />
    </div>
  );
}
