"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { AnimateNumber, ScrambleText } from "@/components/motion-plus";
import { IndiaCircuit } from "@/data/circuits";
import { soundEngine } from "@/lib/sound";
import { JetlinerVector } from "./MonumentVectors";

interface InteractivePassProps {
  circuits: IndiaCircuit[];
  activeCircuit: IndiaCircuit;
  onSelectCircuit: (circuit: IndiaCircuit) => void;
}

export function InteractivePass({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: InteractivePassProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 22 });
  const smoothSheenX = useSpring(sheenX, { stiffness: 200, damping: 25 });
  const smoothSheenY = useSpring(sheenY, { stiffness: 200, damping: 25 });

  const sheenGradient = useMotionTemplate`radial-gradient(circle 280px at ${smoothSheenX}% ${smoothSheenY}%, rgba(254, 0, 0, 0.12), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 14);
    rotateY.set((px - 0.5) * 16);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) < 42) return;
    const currentIndex = circuits.findIndex((c) => c.id === activeCircuit.id);
    const nextIndex =
      info.offset.x < 0
        ? (currentIndex + 1) % circuits.length
        : (currentIndex - 1 + circuits.length) % circuits.length;
    const next = circuits[nextIndex];
    soundEngine.playPaperWhoosh();
    soundEngine.playCircuitSwitch(next.id);
    onSelectCircuit(next);
  };

  return (
    <div className="flex flex-col items-center lg:items-end">
      {/* 3D Perspective + Touch-Swipeable Container */}
      <div className="w-full max-w-[460px] [perspective:1200px]">
        <motion.div
          ref={cardRef}
          onMouseEnter={() => soundEngine.playHoverTick()}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onPanEnd={handlePanEnd}
          style={{
            rotateX: smoothRotateX,
            rotateY: smoothRotateY,
            transformStyle: "preserve-3d",
            touchAction: "pan-y",
          }}
          className="relative overflow-hidden rounded-3xl border border-black/12 bg-white shadow-[0_32px_80px_-20px_rgba(17,12,12,0.16),0_12px_32px_-12px_rgba(254,0,0,0.12)]"
        >
          {/* Specular crimson light tracking pointer */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{ background: sheenGradient }}
          />

          {/* Top Crimson Header Band */}
          <div className="relative flex items-center justify-between bg-[#fe0000] px-6 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em]">
                YESMAD ATELIER · BOARDING PASS
              </span>
            </div>
            <span className="font-mono text-[11px] font-medium tracking-[0.18em]">
              ED. {activeCircuit.edition}
            </span>
          </div>

          {/* Embedded Editorial Photograph Window */}
          <div className="relative mx-5 mt-5 h-56 overflow-hidden rounded-2xl border border-black/8 bg-[#faf8f6] sm:h-64">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCircuit.id}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeCircuit.image}
                  alt={activeCircuit.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                      {activeCircuit.region}
                    </p>
                    <h3 className="font-serif text-3xl font-semibold italic leading-none">
                      {activeCircuit.name}
                    </h3>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em]"
                    style={{
                      backgroundColor: activeCircuit.accent.pill,
                      color: activeCircuit.accent.deep,
                    }}
                  >
                    EDITION {activeCircuit.edition}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Aviation / Rail Telemetry Row */}
          <div className="px-6 pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#6b6363]">
                  ORIGIN HUB
                </span>
                <span className="font-display text-2xl font-extrabold tracking-tight text-[#110c0c]">
                  IND
                </span>
              </div>

              <div className="flex flex-1 items-center gap-2 px-4">
                <span
                  className="h-1.5 w-1.5 rounded-full border transition-colors duration-300"
                  style={{ borderColor: activeCircuit.accent.base }}
                />
                <div className="relative h-px flex-1 border-t border-dashed border-black/25">
                  <motion.div
                    key={activeCircuit.id}
                    initial={{ x: -58, scale: 0.85, opacity: 0 }}
                    animate={{ x: 0, scale: 1, opacity: 1 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-1.5 will-change-transform"
                    style={{ color: "#110c0c" }}
                  >
                    <JetlinerVector
                      className="h-4 w-4"
                      accent={activeCircuit.accent.base}
                    />
                  </motion.div>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-[#fe0000]" />
              </div>

              <div className="text-right">
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#6b6363]">
                  DESTINATION
                </span>
                <ScrambleText
                  text={activeCircuit.code}
                  className="font-display text-2xl font-extrabold tracking-tight text-[#fe0000]"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-black/8 pt-4 font-mono">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                  ELEVATION
                </span>
                <span className="mt-0.5 block text-xs font-medium text-[#110c0c]">
                  <AnimateNumber value={activeCircuit.altitudeMeters} suffix=" M" />
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                  WINDOW
                </span>
                <ScrambleText
                  text={activeCircuit.seasonWindow}
                  className="mt-0.5 block text-xs font-medium text-[#110c0c]"
                />
              </div>
              <div className="text-right">
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                  ALLOCATION
                </span>
                <span className="mt-0.5 block text-xs font-medium text-[#fe0000]">
                  <AnimateNumber value={activeCircuit.passAllocation} suffix=" PASSES" />
                </span>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line */}
          <div className="relative flex items-center px-4">
            <span
              className="-ml-6 h-5 w-5 rounded-full border border-black/10 transition-colors duration-300"
              style={{ backgroundColor: activeCircuit.accent.tint }}
            />
            <div className="mx-2 h-px flex-1 border-t border-dashed border-black/20" />
            <span
              className="-mr-6 h-5 w-5 rounded-full border border-black/10 transition-colors duration-300"
              style={{ backgroundColor: activeCircuit.accent.tint }}
            />
          </div>

          {/* Stub Footer with Barcode & Coordinates */}
          <div
            className="flex items-center justify-between px-6 py-3.5 transition-colors duration-300"
            style={{ backgroundColor: activeCircuit.accent.tint }}
          >
            <div>
              <span
                className="block font-mono text-[9px] uppercase tracking-[0.2em]"
                style={{ color: activeCircuit.accent.deep }}
              >
                COORDINATES
              </span>
              <ScrambleText
                text={activeCircuit.coordinates}
                className="font-mono text-[11px] font-medium text-[#110c0c]"
              />
            </div>
            <a
              href="#atlas"
              onMouseEnter={() => soundEngine.playHoverTick()}
              onClick={() => {
                soundEngine.playPaperWhoosh();
                soundEngine.playClick(580);
              }}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-transform hover:translate-x-0.5"
              style={{
                backgroundColor: activeCircuit.accent.pill,
                color: activeCircuit.accent.deep,
              }}
            >
              <span>INSPECT</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Mobile Swipe Hint */}
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363] lg:hidden">
        SWIPE PASS OR TAP CIRCUIT
      </p>

      {/* Circuit Switcher Tabs (2x2 Grid on Mobile for 44px+ Touch Targets) */}
      <div
        role="group"
        aria-label="Select destination boarding pass"
        className="mt-3 grid w-full max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-4 lg:mt-4"
      >
        {circuits.map((circuit) => {
          const isActive = circuit.id === activeCircuit.id;
          return (
            <button
              key={circuit.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`Preview ${circuit.name} (${circuit.code}) boarding pass`}
              onMouseEnter={() => soundEngine.playHoverTick()}
              onClick={() => {
                soundEngine.playPaperWhoosh();
                soundEngine.playCircuitSwitch(circuit.id);
                onSelectCircuit(circuit);
              }}
              style={
                isActive
                  ? {
                      backgroundColor: circuit.accent.pill,
                      color: circuit.accent.deep,
                      borderColor: circuit.accent.base,
                    }
                  : undefined
              }
              className={`relative flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all ${
                isActive
                  ? "shadow-sm"
                  : "border-black/12 bg-white text-[#110c0c] hover:border-black/30"
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: circuit.accent.base }}
              />
              <span>
                {circuit.edition} · {circuit.code}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
