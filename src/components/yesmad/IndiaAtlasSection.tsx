"use client";

import React, { useState } from "react";
import Image from "next/image";
import indiaMap from "@svg-maps/india";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import {
  AnimateNumber,
  ScrambleText,
  SplitText,
} from "@/components/motion-plus";
import {
  BeaconNode,
  IndiaCircuit,
  SECONDARY_BEACONS,
} from "@/data/circuits";
import { soundEngine } from "@/lib/sound";
import { JetlinerSvgGroup } from "./MonumentVectors";

interface IndiaAtlasSectionProps {
  circuits: IndiaCircuit[];
  activeCircuit: IndiaCircuit;
  onSelectCircuit: (circuit: IndiaCircuit) => void;
}

const HUB_POINT = { x: 187, y: 210 }; // New Delhi Central Hub inside 0 0 612 696

export function IndiaAtlasSection({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: IndiaAtlasSectionProps) {
  const [hoveredBeacon, setHoveredBeacon] = useState<BeaconNode | null>(null);

  const curveTo = (target: { x: number; y: number }) => {
    const mx = (HUB_POINT.x + target.x) / 2;
    const my = Math.min(HUB_POINT.y, target.y) - 42;
    return `M ${HUB_POINT.x} ${HUB_POINT.y} Q ${mx} ${my} ${target.x} ${target.y}`;
  };

  // Sample exact points & tangent angles along the active quadratic flight curve
  const flightSamples = Array.from({ length: 18 }, (_, i) => {
    const t = i / 17;
    const p0 = HUB_POINT;
    const p1 = activeCircuit.mapPoint;
    const cx = (p0.x + p1.x) / 2;
    const cy = Math.min(p0.y, p1.y) - 42;
    const x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * cx + t * t * p1.x;
    const y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * cy + t * t * p1.y;
    const dx = 2 * (1 - t) * (cx - p0.x) + 2 * t * (p1.x - cx);
    const dy = 2 * (1 - t) * (cy - p0.y) + 2 * t * (p1.y - cy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, angle };
  });

  return (
    <section
      id="atlas"
      className="relative border-b border-black/10 bg-[#faf8f6] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#fe0000]">
              02 / THE PAN-INDIA ATLAS
            </span>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#110c0c] md:text-5xl">
              <SplitText text="Inaugural Routes" />
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6b6363]">
            Select any crimson coordinate beacon across India to preview the
            collector dossier, elevation telemetry, and upcoming passage
            allocation.
          </p>
        </div>

        {/* Split Interactive Atlas & Dossier */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Geographically Accurate Vector Map of India */}
          <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-sm lg:col-span-6 md:p-8">
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6363]">
              <span>CARTOGRAPHIC PROJECTION · 08°N – 37°N</span>
              <span className="text-[#fe0000]">PAN-INDIA NETWORK</span>
            </div>

            <div className="relative mx-auto aspect-[612/696] w-full max-w-[490px]">
              <svg
                viewBox={indiaMap.viewBox}
                className="h-full w-full select-none"
                role="img"
                aria-label="Accurate interactive map of India showing YesMad inaugural circuits"
              >
                {/* Lat/Long Graticule Grid */}
                {[120, 240, 360, 480, 600].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="10"
                    y1={y}
                    x2="602"
                    y2={y}
                    stroke="rgba(17,12,12,0.045)"
                    strokeDasharray="3 6"
                  />
                ))}
                {[120, 240, 360, 480].map((x) => (
                  <line
                    key={`lng-${x}`}
                    x1={x}
                    y1="10"
                    x2={x}
                    y2="686"
                    stroke="rgba(17,12,12,0.045)"
                    strokeDasharray="3 6"
                  />
                ))}

                {/* All 36 Accurate Indian States & Union Territories */}
                <g>
                  {indiaMap.locations.map((loc) => {
                    const isHighlighted = loc.id === activeCircuit.stateId;
                    const circuitMatch = circuits.find(
                      (c) => c.stateId === loc.id
                    );

                    return (
                      <path
                        key={loc.id}
                        d={loc.path}
                        fill={
                          isHighlighted
                            ? activeCircuit.accent.pill
                            : "#faf8f6"
                        }
                        stroke={
                          isHighlighted
                            ? activeCircuit.accent.base
                            : "rgba(17, 12, 12, 0.28)"
                        }
                        strokeWidth={isHighlighted ? 1.45 : 0.75}
                        strokeLinejoin="round"
                        onClick={() => {
                          if (circuitMatch) {
                            soundEngine.playRouteFlight();
                            soundEngine.playCircuitSwitch(circuitMatch.id);
                            onSelectCircuit(circuitMatch);
                          }
                        }}
                        className={`transition-colors duration-300 ${
                          circuitMatch ? "cursor-pointer hover:opacity-90" : ""
                        }`}
                      >
                        <title>{loc.name}</title>
                      </path>
                    );
                  })}
                </g>

                {/* Secondary Phase-II Dashed Arcs */}
                {SECONDARY_BEACONS.map((b) => (
                  <path
                    key={`arc-${b.id}`}
                    d={curveTo(b.mapPoint)}
                    fill="none"
                    stroke="rgba(17,12,12,0.16)"
                    strokeWidth="1.1"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Active Route Arc in Selected Circuit's Pigment */}
                <motion.path
                  key={`active-route-${activeCircuit.id}`}
                  d={curveTo(activeCircuit.mapPoint)}
                  fill="none"
                  stroke={activeCircuit.accent.base}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Animated Live Jetliner Flying Along the Active Route Arc */}
                <motion.g
                  key={`active-plane-${activeCircuit.id}`}
                  initial={{
                    x: flightSamples[0].x,
                    y: flightSamples[0].y,
                    rotate: flightSamples[0].angle,
                    scale: 0.75,
                    opacity: 0,
                  }}
                  animate={{
                    x: flightSamples.map((p) => p.x),
                    y: flightSamples.map((p) => p.y),
                    rotate: flightSamples.map((p) => p.angle),
                    scale: [0.8, 1.12, 1.12, 0.95],
                    opacity: [0, 1, 1, 0.95],
                  }}
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                >
                  <JetlinerSvgGroup
                    scale={0.68}
                    fill="#110c0c"
                    accent={activeCircuit.accent.base}
                  />
                </motion.g>

                {/* Hub Marker (New Delhi Central Dispatch) */}
                <g transform={`translate(${HUB_POINT.x}, ${HUB_POINT.y})`}>
                  <circle r="4.5" fill="#110c0c" />
                  <text
                    x="10"
                    y="-6"
                    className="fill-[#6b6363] font-mono text-[10px] tracking-widest"
                  >
                    HUB · DEL
                  </text>
                </g>

                {/* Secondary Edition 02 Beacons */}
                {SECONDARY_BEACONS.map((beacon) => (
                  <g
                    key={beacon.id}
                    transform={`translate(${beacon.mapPoint.x}, ${beacon.mapPoint.y})`}
                    onMouseEnter={() => {
                      soundEngine.playHoverTick();
                      setHoveredBeacon(beacon);
                    }}
                    onMouseLeave={() => setHoveredBeacon(null)}
                    className="cursor-pointer"
                  >
                    <circle r="13" fill="transparent" />
                    <circle
                      r="4"
                      fill="#ffffff"
                      stroke="#110c0c"
                      strokeWidth="1.3"
                    />
                    <text
                      x="9"
                      y="3.5"
                      className="fill-[#6b6363] font-mono text-[10px] tracking-wider"
                    >
                      {beacon.code}
                    </text>
                  </g>
                ))}

                {/* Flagship Edition 01 Interactive Pins — Each in its Signature Pigment */}
                {circuits.map((circuit) => {
                  const isActive = circuit.id === activeCircuit.id;
                  return (
                    <g
                      key={circuit.id}
                      transform={`translate(${circuit.mapPoint.x}, ${circuit.mapPoint.y})`}
                      onMouseEnter={() => soundEngine.playHoverTick()}
                      onClick={() => {
                        soundEngine.playRouteFlight();
                        soundEngine.playCircuitSwitch(circuit.id);
                        onSelectCircuit(circuit);
                      }}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <motion.circle
                          r="20"
                          fill="none"
                          stroke={circuit.accent.base}
                          strokeWidth="1.6"
                          initial={{ scale: 0.6, opacity: 0.9 }}
                          animate={{ scale: 1.5, opacity: 0 }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      )}
                      <circle r="18" fill="transparent" />
                      <circle
                        r={isActive ? 8 : 6}
                        fill={isActive ? circuit.accent.base : "#ffffff"}
                        stroke={circuit.accent.base}
                        strokeWidth="2.4"
                      />
                      <text
                        x={circuit.id === "udaipur" ? -82 : 12}
                        y="4"
                        fill={isActive ? circuit.accent.deep : "#110c0c"}
                        className="font-mono text-[11px] font-semibold tracking-[0.14em]"
                      >
                        {circuit.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating Phase-II Tooltip */}
              <AnimatePresence>
                {hoveredBeacon && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="pointer-events-none absolute right-2 bottom-2 rounded-xl border border-black/10 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-sm"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#fe0000]">
                      {hoveredBeacon.phase} · NEXT CHAPTER
                    </p>
                    <p className="font-sans text-xs font-bold text-[#110c0c]">
                      {hoveredBeacon.name} · {hoveredBeacon.region}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Map Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6b6363]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#fe0000]" />
                  Edition 01 Flagship
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full border border-[#110c0c] bg-white" />
                  Edition 02 Horizon
                </span>
              </div>
              <span>440 TOTAL LAUNCH PASSES</span>
            </div>
          </div>

          {/* Right: Live Editorial Dossier Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
              {/* Circuit Selector Strip */}
              <div className="grid grid-cols-4 border-b border-black/10">
                {circuits.map((c) => {
                  const active = c.id === activeCircuit.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onMouseEnter={() => soundEngine.playHoverTick()}
                      onClick={() => {
                        soundEngine.playRouteFlight();
                        soundEngine.playCircuitSwitch(c.id);
                        onSelectCircuit(c);
                      }}
                      style={
                        active
                          ? {
                              backgroundColor: c.accent.pill,
                              color: c.accent.deep,
                            }
                          : undefined
                      }
                      className={`relative cursor-pointer px-3 py-4 text-left transition-colors ${
                        active
                          ? ""
                          : "bg-white text-[#110c0c] hover:bg-[#faf8f6]"
                      }`}
                    >
                      <span
                        className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em]"
                        style={{
                          color: active ? c.accent.deep : "#6b6363",
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: c.accent.base }}
                        />
                        ED. {c.edition}
                      </span>
                      <span className="mt-0.5 block truncate font-sans text-xs font-bold uppercase tracking-wide sm:text-sm">
                        {c.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Dossier Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCircuit.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-12"
                >
                  {/* Vertical Portrait Image */}
                  <div className="relative h-72 overflow-hidden sm:col-span-5 sm:h-auto sm:min-h-[420px]">
                    <Image
                      src={activeCircuit.image}
                      alt={activeCircuit.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover"
                    />
                    <div
                      className="absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em]"
                      style={{
                        backgroundColor: activeCircuit.accent.pill,
                        color: activeCircuit.accent.deep,
                      }}
                    >
                      {activeCircuit.code}
                    </div>
                  </div>

                  {/* Editorial Dossier Copy */}
                  <div
                    className="flex flex-col justify-between p-7 sm:col-span-7 md:p-8"
                    style={{ backgroundColor: activeCircuit.accent.tint }}
                  >
                    <div>
                      <div
                        className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                        style={{ color: activeCircuit.accent.deep }}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{activeCircuit.region}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-4xl font-semibold italic leading-tight text-[#110c0c]">
                        {activeCircuit.name}
                      </h3>
                      <p className="mt-1 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#524a4a]">
                        {activeCircuit.tagline}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#3a3333]">
                        {activeCircuit.description}
                      </p>

                      {/* Highlights List */}
                      <ul className="mt-5 space-y-2 border-t border-black/8 pt-4">
                        {activeCircuit.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 font-mono text-[11px] text-[#110c0c]"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: activeCircuit.accent.base,
                              }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Telemetry & Action */}
                    <div className="mt-6 border-t border-black/8 pt-4">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <div>
                          <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                            COORDINATES
                          </span>
                          <ScrambleText
                            text={activeCircuit.coordinates}
                            className="font-medium text-[#110c0c]"
                          />
                        </div>
                        <div className="text-right">
                          <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                            ALTITUDE
                          </span>
                          <AnimateNumber
                            value={activeCircuit.altitudeMeters}
                            suffix=" M"
                            className="font-semibold text-[#110c0c]"
                          />
                        </div>
                      </div>

                      <a
                        href="#waitlist"
                        onClick={() => soundEngine.playClick(620)}
                        className="mt-5 flex w-full items-center justify-between rounded-full bg-[#fe0000] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#d40000]"
                      >
                        <span>Request {activeCircuit.name} Pass</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
