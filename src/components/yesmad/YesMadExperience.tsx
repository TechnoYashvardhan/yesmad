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
import { FoundingWaitlist } from "./FoundingWaitlist";
import { EditorialFooter } from "./EditorialFooter";
import { FlightCorridorDivider } from "./FlightCorridorDivider";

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
        <main>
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
      </div>
    </MotionConfig>
  );
}
