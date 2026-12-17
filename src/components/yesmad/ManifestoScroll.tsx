"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const STANZA_SEGMENTS = [
  { text: "From silent ", highlight: false },
  { text: "Himalayan ridges", highlight: true },
  { text: " to ", highlight: false },
  { text: "floating marble palaces,", highlight: true },
  { text: " every ticket is crafted for those who ", highlight: false },
  { text: "collect India.", highlight: true },
];

const PILLARS = [
  {
    index: "01",
    title: "Curated Passages",
    body: "Hand-verified sanctuaries, private piers, and after-hours monument entries unified into one seamless pass.",
  },
  {
    index: "02",
    title: "Concise Concierge",
    body: "Zero crowded itineraries. Dedicated regional hosts coordinate altitude, light windows, and private transit.",
  },
  {
    index: "03",
    title: "Collectible Artifacts",
    body: "Every YesMad booking issues a numbered edition stub—designed like fine Swiss print, kept for a lifetime.",
  },
];

export function ManifestoScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  // Scroll-linked choreography: strike-through across "a seat", horizontal drift, and stanza focus
  const strikeScale = useTransform(scrollYProgress, [0.05, 0.28], [0, 1]);
  const lineOneX = useTransform(scrollYProgress, [0, 0.35], [-14, 0]);
  const lineTwoX = useTransform(scrollYProgress, [0.04, 0.38], [18, 0]);
  const passageOpacity = useTransform(scrollYProgress, [0.05, 0.3], [0.55, 1]);
  const stanzaOpacity = useTransform(scrollYProgress, [0.12, 0.4], [0.55, 1]);
  const stanzaY = useTransform(scrollYProgress, [0.12, 0.4], [14, 0]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-black/10 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Eyebrow */}
        <div className="mb-12 flex items-center justify-between border-b border-black/10 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#fe0000]">
            01 / THE MANIFESTO
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6b6363]">
            PHILOSOPHY OF TRANSIT
          </span>
        </div>

        {/* Kinetic Editorial Typography — Crystal-clear Spacing & Scroll Choreography */}
        <div className="max-w-5xl space-y-5 md:space-y-7">
          {/* Line 1: Most platforms sell a seat (with animated crimson strike-through) */}
          <motion.p
            style={{ x: lineOneX }}
            className="font-sans text-[clamp(1.65rem,3.6vw,3.15rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[#6b6363]"
          >
            Most platforms sell{" "}
            <span className="relative inline-block text-[#110c0c]">
              a seat.
              <motion.span
                aria-hidden="true"
                style={{ scaleX: strikeScale }}
                className="absolute inset-x-0 top-[54%] h-[2.5px] origin-left bg-[#fe0000]"
              />
            </span>
          </motion.p>

          {/* Line 2: YesMad composes a passage. */}
          <motion.h2
            style={{ x: lineTwoX, opacity: passageOpacity }}
            className="font-serif text-[clamp(2.5rem,6vw,5.4rem)] font-medium italic leading-[1.06] tracking-[-0.01em] text-[#110c0c]"
          >
            YesMad{" "}
            <span className="text-[#fe0000]">composes a passage.</span>
          </motion.h2>

          {/* Line 3: Staggered Editorial Stanza with Generous Word Spacing */}
          <motion.p
            style={{ opacity: stanzaOpacity, y: stanzaY }}
            className="max-w-4xl pt-2 font-sans text-[clamp(1.25rem,2.35vw,2.05rem)] font-normal leading-[1.45] tracking-[-0.01em] text-[#2a2323]"
          >
            {STANZA_SEGMENTS.map((seg, idx) =>
              seg.highlight ? (
                <span
                  key={idx}
                  className="font-serif text-[1.12em] font-semibold italic text-[#fe0000] underline decoration-[#fe0000]/30 decoration-1 underline-offset-4"
                >
                  {seg.text}
                </span>
              ) : (
                <span key={idx}>{seg.text}</span>
              )
            )}
          </motion.p>
        </div>

        {/* 3 Swiss Editorial Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.65,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-white p-8 transition-colors hover:bg-[#faf8f6] md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#fe0000]">
                  {pillar.index}
                </span>
                <span className="h-2 w-2 rounded-full border border-[#fe0000] transition-colors group-hover:bg-[#fe0000]" />
              </div>
              <h3 className="mt-6 font-serif text-3xl font-semibold text-[#110c0c]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6b6363]">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
