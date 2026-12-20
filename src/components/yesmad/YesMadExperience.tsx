"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { INDIA_CIRCUITS, IndiaCircuit } from "@/data/circuits";
import { soundEngine } from "@/lib/sound";
import { PreloaderCurtain } from "./PreloaderCurtain";
import { FloatingHeader } from "./FloatingHeader";
import { HeroStage } from "./HeroStage";
import { VelocityTicker } from "./VelocityTicker";
import { ManifestoScroll } from "./ManifestoScroll";
import { IndiaAtlasSection } from "./IndiaAtlasSection";
import { InauguralGallery } from "./InauguralGallery";
import { FlightCorridorDivider } from "./FlightCorridorDivider";
import { FoundingWaitlist } from "./FoundingWaitlist";
import { EditorialFooter } from "./EditorialFooter";
import { MobileDock } from "./MobileDock";

export function YesMadExperience() {
  const [activeCircuit, setActiveCircuit] = useState<IndiaCircuit>(
    INDIA_CIRCUITS[0]
  );

  useEffect(() => {
    soundEngine.init();
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-[#110c0c]">
        {/* Accessible Skip Navigation Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1000] focus:rounded-full focus:bg-[#fe0000] focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Preloader Sequence */}
        <PreloaderCurtain />

        {/* Scroll Progress Crimson Thread */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-[#fe0000]"
        />

        {/* Floating Minimalist Swiss Header */}
        <FloatingHeader />

        {/* Main Editorial Flow */}
        <main id="main-content" tabIndex={-1} className="outline-none">
          <HeroStage
            circuits={INDIA_CIRCUITS}
            activeCircuit={activeCircuit}
            onSelectCircuit={setActiveCircuit}
          />
          <VelocityTicker />
          <ManifestoScroll />
          <IndiaAtlasSection
            circuits={INDIA_CIRCUITS}
            activeCircuit={activeCircuit}
            onSelectCircuit={setActiveCircuit}
          />
          <InauguralGallery
            circuits={INDIA_CIRCUITS}
            activeCircuit={activeCircuit}
            onSelectCircuit={setActiveCircuit}
          />
          <FlightCorridorDivider />
          <FoundingWaitlist
            circuits={INDIA_CIRCUITS}
            activeCircuit={activeCircuit}
            onSelectCircuit={setActiveCircuit}
          />
        </main>

        <EditorialFooter />

        {/* Pocket Concierge Mobile Dock (< lg) */}
        <MobileDock
          circuits={INDIA_CIRCUITS}
          activeCircuit={activeCircuit}
          onSelectCircuit={setActiveCircuit}
        />
      </div>
    </MotionConfig>
  );
}
