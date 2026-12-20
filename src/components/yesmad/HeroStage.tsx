"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { Magnetic, SplitText } from "@/components/motion-plus";
import { IndiaCircuit } from "@/data/circuits";
import { soundEngine } from "@/lib/sound";
import { InteractivePass } from "./InteractivePass";
import { MonumentBackdrop } from "./MonumentBackdrop";
import { JetlinerSvgGroup } from "./MonumentVectors";

interface HeroStageProps {
  circuits: IndiaCircuit[];
  activeCircuit: IndiaCircuit;
  onSelectCircuit: (circuit: IndiaCircuit) => void;
}

export function HeroStage({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: HeroStageProps) {
  // Sample a sweeping diagonal sky flight curve for the Hero ambient airliner
  const skySamples = Array.from({ length: 16 }, (_, i) => {
    const t = i / 15;
    const p0 = { x: 60, y: 260 };
    const c = { x: 520, y: 70 };
    const p1 = { x: 1080, y: 40 };
    const x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x;
    const y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y;
    const dx = 2 * (1 - t) * (c.x - p0.x) + 2 * t * (p1.x - c.x);
    const dy = 2 * (1 - t) * (c.y - p0.y) + 2 * t * (p1.y - c.y);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, angle };
  });

  return (
    <section
      id="top"
      className="editorial-grain relative overflow-hidden border-b border-black/10 bg-white pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* 45-Degree Tilted Indian Monument Vector Strips Backdrop */}
      <MonumentBackdrop />

      {/* Subtle architectural Swiss hairline guides + active circuit ambient tint + Hero Sky Jetliner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <div className="absolute inset-y-0 left-10 hidden w-px bg-black/[0.04] md:block" />
        <div className="absolute inset-y-0 right-10 hidden w-px bg-black/[0.04] md:block" />
        <motion.div
          animate={{ backgroundColor: activeCircuit.accent.pill }}
          transition={{ duration: 0.7 }}
          className="absolute top-24 right-8 h-80 w-80 rounded-full opacity-40 blur-3xl"
        />

        {/* Animated Sky Flight Arc & Luxury Jetliner */}
        <svg
          viewBox="0 0 1120 320"
          className="absolute top-16 left-0 w-full opacity-90"
          fill="none"
        >
          <motion.path
            d="M 60 260 Q 520 70 1080 40"
            stroke="#fe0000"
            strokeOpacity="0.3"
            strokeWidth="1.4"
            strokeDasharray="5 7"
            animate={{ strokeDashoffset: [24, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          />
          <motion.g
            initial={{
              x: skySamples[0].x,
              y: skySamples[0].y,
              rotate: skySamples[0].angle,
              opacity: 0,
            }}
            animate={{
              x: skySamples.map((p) => p.x),
              y: skySamples.map((p) => p.y),
              rotate: skySamples.map((p) => p.angle),
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
          >
            <JetlinerSvgGroup scale={0.75} fill="#110c0c" accent="#fe0000" />
          </motion.g>
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          {/* Clean Architectural Rule + 4-Circuit Spectrum Dots */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex origin-left flex-wrap items-center gap-4"
          >
            <span className="h-px w-12 bg-[#fe0000]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#6b6363]">
              YESMAD INDIA · HOUSE OF CURATED PASSAGES
            </span>
            <span className="inline-flex items-center gap-1.5">
              {circuits.map((c) => (
                <span
                  key={c.id}
                  title={`${c.name} · ${c.accent.name}`}
                  className="h-2 w-2 rounded-full transition-transform duration-300"
                  style={{
                    backgroundColor: c.accent.base,
                    transform:
                      c.id === activeCircuit.id ? "scale(1.35)" : "scale(1)",
                  }}
                />
              ))}
            </span>
          </motion.div>

          {/* Exact Motto: The Art of Travelling */}
          <h1 className="text-[#110c0c]">
            <span className="block font-sans text-[clamp(2.85rem,6vw,5.2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              <SplitText text="The Art of" trigger="mount" delay={0.2} />
            </span>
            <span className="mt-1 block font-serif text-[clamp(3.6rem,8vw,7.2rem)] font-medium italic leading-[1.06] tracking-[-0.01em] text-[#fe0000]">
              <SplitText text="Travelling" trigger="mount" delay={0.34} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#5c5454] md:text-lg"
          >
            A new luxury flight &amp; passage ticketing house across India’s
            most extraordinary sanctuaries—from silent Himalayan ridges to
            floating marble palaces. Every ticket issued as a numbered
            collector’s artifact.
          </motion.p>

          {/* Bespoke Editorial Pre-Launch Dispatch Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl border-y border-black/10 py-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="h-2 w-2 rotate-45 transition-colors duration-300"
                  style={{ backgroundColor: activeCircuit.accent.base }}
                />
                <span className="font-serif text-lg italic text-[#110c0c]">
                  Curtain rises{" "}
                  <span className="font-semibold text-[#fe0000]">
                    Spring 2027
                  </span>
                </span>
              </div>
              <span
                className="rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-300"
                style={{
                  backgroundColor: activeCircuit.accent.tint,
                  color: activeCircuit.accent.deep,
                }}
              >
                {activeCircuit.name.toUpperCase()} · {activeCircuit.accent.name.toUpperCase()}
              </span>
            </div>
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.2}>
              <a
                href="#waitlist"
                onMouseEnter={() => soundEngine.playHoverTick()}
                onClick={() => {
                  soundEngine.playPaperWhoosh();
                  soundEngine.playClick(600);
                }}
                className="group inline-flex items-center gap-3 rounded-full bg-[#fe0000] px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white shadow-[0_14px_34px_rgba(254,0,0,0.28)] transition-all hover:bg-[#d40000]"
              >
                <span>Request Founding Pass</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>

            <a
              href="#atlas"
              onMouseEnter={() => soundEngine.playHoverTick()}
              onClick={() => {
                soundEngine.playPaperWhoosh();
                soundEngine.playClick(460);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#110c0c] transition-colors hover:border-[#fe0000] hover:text-[#fe0000]"
            >
              <span>Explore India Atlas</span>
            </a>
          </motion.div>

          {/* Swiss Metadata Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-black/10 pt-6"
          >
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]">
                COVERAGE
              </span>
              <span className="mt-1 block font-sans text-lg font-bold tracking-tight text-[#110c0c]">
                28 STATES
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]">
                INAUGURAL
              </span>
              <span className="mt-1 block font-sans text-lg font-bold tracking-tight text-[#fe0000]">
                440 PASSES
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]">
                ACCESS
              </span>
              <span className="mt-1 block font-sans text-lg font-bold tracking-tight text-[#110c0c]">
                BY INVITATION
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive 3D Boarding Pass Column */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <InteractivePass
            circuits={circuits}
            activeCircuit={activeCircuit}
            onSelectCircuit={onSelectCircuit}
          />
        </motion.div>
      </div>
    </section>
  );
}
