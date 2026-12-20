"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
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

const emptySubscribe = () => () => {};
const getDesktopSnapshot = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;
const getServerSnapshot = () => false;

export function InauguralGallery({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: InauguralGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  const isDesktop = useSyncExternalStore(
    emptySubscribe,
    getDesktopSnapshot,
    getServerSnapshot
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const handleDeckScroll = () => {
    const el = deckRef.current;
    if (!el || isDesktop) return;
    const cardWidth = el.clientWidth * 0.84;
    if (cardWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setMobileIndex(Math.max(0, Math.min(circuits.length - 1, idx)));
  };

  const scrollToPlate = (idx: number) => {
    const el = deckRef.current;
    const child = el?.children[idx] as HTMLElement | undefined;
    child?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setMobileIndex(idx);
    soundEngine.playHoverTick();
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-black/10 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-black/10 pb-6 md:mb-12 md:flex-row md:items-end md:gap-6 md:pb-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#fe0000]">
              03 / EDITORIAL PLATES
            </span>
            <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#110c0c] md:text-5xl">
              <SplitText text="Curated Sanctuaries" />
            </h2>
          </div>
          <p className="max-w-md font-serif text-lg italic text-[#5c5454] md:text-xl">
            &ldquo;Four corners of the subcontinent, composed in alabaster stone,
            mist, and signal crimson.&rdquo;
          </p>
        </div>

        {/* Mobile Lookbook Swipe Indicator */}
        <div className="mb-4 flex items-center justify-between md:hidden">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]">
            0{mobileIndex + 1} / 0{circuits.length} · SWIPE PLATES →
          </span>
          <div className="flex items-center gap-1.5">
            {circuits.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                aria-label={`Scroll to plate ${idx + 1}: ${c.name}`}
                onClick={() => scrollToPlate(idx)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full"
              >
                <span
                  className="block h-2 rounded-full transition-all"
                  style={{
                    width: idx === mobileIndex ? "18px" : "8px",
                    backgroundColor:
                      idx === mobileIndex ? c.accent.base : "rgba(17,12,12,0.2)",
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Horizontal Snap Deck -> Desktop Staggered Parallax Grid */}
        <div
          ref={deckRef}
          onScroll={handleDeckScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0 lg:gap-12"
        >
          {circuits.map((circuit, idx) => {
            const isOdd = idx % 2 === 1;
            const isSelected = circuit.id === activeCircuit.id;

            return (
              <motion.article
                key={circuit.id}
                style={
                  isDesktop
                    ? { y: isOdd ? rightParallax : leftParallax }
                    : undefined
                }
                className={`group w-[84vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none ${
                  isOdd ? "md:mt-16" : ""
                }`}
              >
                <button
                  type="button"
                  aria-label={`Select ${circuit.name} (${circuit.code}) pass and jump to reservation`}
                  onMouseEnter={() => soundEngine.playHoverTick()}
                  onClick={() => {
                    soundEngine.playPaperWhoosh();
                    soundEngine.playCircuitSwitch(circuit.id);
                    onSelectCircuit(circuit);
                    const el = document.getElementById("waitlist");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`relative w-full cursor-pointer overflow-hidden rounded-3xl border bg-[#faf8f6] text-left transition-all duration-500 ${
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
                      sizes="(max-width: 768px) 84vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                    {/* Top Plate Meta */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-5 sm:top-5">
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
                    <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-6 sm:bottom-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/85">
                        {circuit.region} · {circuit.seasonWindow}
                      </span>
                      <h3 className="mt-1 font-serif text-3xl font-semibold italic leading-none sm:text-4xl md:text-5xl">
                        {circuit.name}
                      </h3>
                    </div>
                  </div>

                  {/* Tinted Editorial Caption Strip */}
                  <div
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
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
                      className="w-fit shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{
                        backgroundColor: circuit.accent.pill,
                        color: circuit.accent.deep,
                      }}
                    >
                      {circuit.passAllocation} PASSES
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
