"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SplitText } from "@/components/motion-plus";
import { IndiaCircuit } from "@/data/circuits";
import { soundEngine } from "@/lib/sound";

interface InauguralGalleryProps {
  circuits: IndiaCircuit[];
  activeCircuit: IndiaCircuit;
  onSelectCircuit: (circuit: IndiaCircuit) => void;
}

export function InauguralGallery({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: InauguralGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-black/10 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#fe0000]">
              03 / EDITORIAL PLATES
            </span>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#110c0c] md:text-5xl">
              <SplitText text="Curated Sanctuaries" />
            </h2>
          </div>
          <p className="max-w-md font-serif text-xl italic text-[#5c5454]">
            &ldquo;Four corners of the subcontinent, composed in alabaster stone,
            mist, and signal crimson.&rdquo;
          </p>
        </div>

        {/* Asymmetric Staggered Magazine Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {circuits.map((circuit, idx) => {
            const isOdd = idx % 2 === 1;
            const isSelected = circuit.id === activeCircuit.id;

            return (
              <motion.article
                key={circuit.id}
                style={{ y: isOdd ? rightParallax : leftParallax }}
                className={`group ${isOdd ? "md:mt-16" : ""}`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => soundEngine.playHoverTick()}
                  onClick={() => {
                    soundEngine.playPaperWhoosh();
                    soundEngine.playCircuitSwitch(circuit.id);
                    onSelectCircuit(circuit);
                    const el = document.getElementById("waitlist");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectCircuit(circuit);
                    }
                  }}
                  className={`relative cursor-pointer overflow-hidden rounded-3xl border bg-[#faf8f6] transition-all duration-500 ${
                    isSelected
                      ? "border-[#fe0000] shadow-[0_24px_60px_-20px_rgba(254,0,0,0.22)]"
                      : "border-black/10 hover:border-[#fe0000]/60"
                  }`}
                >
                  {/* Portrait Photo Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={circuit.image}
                      alt={circuit.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

                    {/* Top Plate Meta */}
                    <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                      <span
                        className="rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                        style={{
                          backgroundColor: circuit.accent.pill,
                          color: circuit.accent.deep,
                        }}
                      >
                        PLATE {circuit.edition} · {circuit.code}
                      </span>
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full opacity-95 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                        style={{
                          backgroundColor: circuit.accent.pill,
                          color: circuit.accent.deep,
                        }}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Bottom Plate Title */}
                    <div className="absolute inset-x-6 bottom-6 text-white">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/85">
                        {circuit.region} · {circuit.seasonWindow}
                      </span>
                      <h3 className="mt-1 font-serif text-4xl font-semibold italic leading-none md:text-5xl">
                        {circuit.name}
                      </h3>
                    </div>
                  </div>

                  {/* Tinted Editorial Caption Strip */}
                  <div
                    className="flex items-center justify-between px-6 py-4"
                    style={{ backgroundColor: circuit.accent.tint }}
                  >
                    <div>
                      <p className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#110c0c]">
                        {circuit.tagline}
                      </p>
                      <p
                        className="mt-0.5 font-mono text-[10px]"
                        style={{ color: circuit.accent.deep }}
                      >
                        {circuit.curatorNote}
                      </p>
                    </div>
                    <span
                      className="ml-4 shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{
                        backgroundColor: circuit.accent.pill,
                        color: circuit.accent.deep,
                      }}
                    >
                      {circuit.passAllocation} PASSES
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
