"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Compass, Layers, Plane } from "lucide-react";
import { IndiaCircuit } from "@/data/circuits";
import { soundEngine } from "@/lib/sound";

interface MobileDockProps {
  circuits: IndiaCircuit[];
  activeCircuit: IndiaCircuit;
  onSelectCircuit: (circuit: IndiaCircuit) => void;
}

/**
 * Mobile & tablet pocket concierge dock (< lg).
 * Provides one-thumb circuit cycling, section jump links, and immediate pass reservation,
 * automatically hiding when the user enters the Founding Waitlist section.
 */
export function MobileDock({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: MobileDockProps) {
  const [hideInWaitlist, setHideInWaitlist] = useState(false);

  useEffect(() => {
    const waitlistEl = document.getElementById("waitlist");
    if (!waitlistEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideInWaitlist(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(waitlistEl);
    return () => observer.disconnect();
  }, []);

  const cycleNextCircuit = () => {
    const idx = circuits.findIndex((c) => c.id === activeCircuit.id);
    const next = circuits[(idx + 1) % circuits.length];
    soundEngine.playPaperWhoosh();
    soundEngine.playCircuitSwitch(next.id);
    onSelectCircuit(next);
  };

  return (
    <AnimatePresence>
      {!hideInWaitlist && (
        <motion.nav
          aria-label="Mobile quick navigation"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="flex items-center justify-between gap-1.5 rounded-full border border-black/12 bg-white/95 p-1.5 shadow-[0_18px_50px_rgba(17,12,12,0.18)] backdrop-blur-lg">
            {/* Tap to cycle active Indian circuit */}
            <button
              type="button"
              onClick={cycleNextCircuit}
              aria-label={`Active circuit ${activeCircuit.name}. Tap to switch to next destination`}
              style={{
                backgroundColor: activeCircuit.accent.pill,
                color: activeCircuit.accent.deep,
              }}
              className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-transform active:scale-95"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: activeCircuit.accent.base }}
              />
              <span>{activeCircuit.code}</span>
            </button>

            {/* Quick Section Jumps */}
            <a
              href="#atlas"
              onClick={() => soundEngine.playClick(500)}
              aria-label="Jump to Pan-India Atlas"
              className="flex min-h-[44px] items-center gap-1.5 rounded-full px-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#110c0c] transition-colors hover:text-[#fe0000]"
            >
              <Compass className="h-3.5 w-3.5 text-[#fe0000]" />
              <span>Atlas</span>
            </a>

            <a
              href="#gallery"
              onClick={() => soundEngine.playClick(500)}
              aria-label="Jump to Editorial Plates"
              className="flex min-h-[44px] items-center gap-1.5 rounded-full px-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#110c0c] transition-colors hover:text-[#fe0000]"
            >
              <Layers className="h-3.5 w-3.5 text-[#6b6363]" />
              <span>Plates</span>
            </a>

            {/* Primary Reserve Action */}
            <a
              href="#waitlist"
              onClick={() => {
                soundEngine.playPaperWhoosh();
                soundEngine.playClick(620);
              }}
              className="flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#fe0000] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_6px_18px_rgba(254,0,0,0.28)] transition-colors hover:bg-[#d40000]"
            >
              <Plane className="h-3.5 w-3.5" />
              <span>Pass</span>
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
