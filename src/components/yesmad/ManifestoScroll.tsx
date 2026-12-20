"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const PILLARS = [
  {
    index: "01",
    title: "Curated Passages",
    body: "Hand-verified sanctuaries, private piers, and after-hours monument entries unified into one seamless pass.",
    tint: "#FDF5E8",
    pill: "#FAE8CD",
    deep: "#8E5605",
    dot: "#E88B00",
  },
  {
    index: "02",
    title: "Concise Concierge",
    body: "Zero crowded itineraries. Dedicated regional hosts coordinate altitude, light windows, and private transit.",
    tint: "#E9F3F1",
    pill: "#CFE5E1",
    deep: "#0F4D40",
    dot: "#0D7C66",
  },
  {
    index: "03",
    title: "Collectible Artifacts",
    body: "Every YesMad booking issues a numbered edition stub—designed like fine Swiss print, kept for a lifetime.",
    tint: "#EBEFFB",
    pill: "#D2DCF7",
    deep: "#183282",
    dot: "#1D4ED8",
  },
];

export function ManifestoScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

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

        {/* Kinetic Editorial Typography with High-Contrast Tertiary Pill Tints */}
        <div className="max-w-5xl space-y-5 md:space-y-7">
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

          <motion.h2
            style={{ x: lineTwoX, opacity: passageOpacity }}
            className="font-serif text-[clamp(2.5rem,6vw,5.4rem)] font-medium italic leading-[1.08] tracking-[-0.01em] text-[#110c0c]"
          >
            YesMad{" "}
            <span className="text-[#fe0000]">composes a passage.</span>
          </motion.h2>

          <motion.p
            style={{ opacity: stanzaOpacity, y: stanzaY }}
            className="max-w-4xl pt-2 font-sans text-[clamp(1.2rem,2.25vw,1.95rem)] font-normal leading-[1.55] tracking-[-0.01em] text-[#2a2323]"
          >
            From silent{" "}
            <span className="inline-block rounded-lg bg-[#D2DCF7] px-2.5 py-0.5 font-serif text-[1.08em] font-semibold italic text-[#183282]">
              Himalayan ridges
            </span>{" "}
            to{" "}
            <span className="inline-block rounded-lg bg-[#FAE8CD] px-2.5 py-0.5 font-serif text-[1.08em] font-semibold italic text-[#8E5605]">
              floating marble palaces
            </span>{" "}
            and{" "}
            <span className="inline-block rounded-lg bg-[#CFE5E1] px-2.5 py-0.5 font-serif text-[1.08em] font-semibold italic text-[#0F4D40]">
              misty backwaters
            </span>
            , every ticket is crafted for those who{" "}
            <span className="font-serif text-[1.12em] font-semibold italic text-[#fe0000] underline decoration-[#fe0000]/35 decoration-2 underline-offset-4">
              collect India.
            </span>
          </motion.p>
        </div>

        {/* 3 Swiss Editorial Pillars — Each Lit with its Own Soft Tint & Deep Ink */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ backgroundColor: pillar.tint }}
              className="group rounded-2xl border border-black/8 p-8 transition-transform duration-300 hover:-translate-y-1 md:p-9"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    backgroundColor: pillar.pill,
                    color: pillar.deep,
                  }}
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.2em]"
                >
                  {pillar.index}
                </span>
                <span
                  style={{ backgroundColor: pillar.dot }}
                  className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                />
              </div>
              <h3 className="mt-6 font-serif text-3xl font-semibold text-[#110c0c]">
                {pillar.title}
              </h3>
              <p
                style={{ color: pillar.deep }}
                className="mt-3 text-sm leading-relaxed opacity-90"
              >
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
