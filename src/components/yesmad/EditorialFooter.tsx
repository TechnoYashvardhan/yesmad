"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { Magnetic } from "@/components/motion-plus";
import { soundEngine } from "@/lib/sound";
import { YesMadLogo } from "./YesMadLogo";

export function EditorialFooter() {
  return (
    <footer className="bg-white pt-16 pb-24 text-[#110c0c] lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Meta Row */}
        <div className="grid grid-cols-1 gap-8 border-b border-black/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <YesMadLogo variant="crimson-badge" className="h-9 w-9 shrink-0" />
              <p className="font-serif text-xl italic text-[#fe0000]">
                The Art of Travelling
              </p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6b6363]">
              A pan-India luxury travel &amp; collectible ticketing atelier.
              Opening inaugural passages across Rajasthan, Ladakh, and Kerala.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 font-mono text-[11px] md:col-span-5">
            <div className="space-y-1">
              <span className="mb-1.5 block text-[9px] uppercase tracking-[0.22em] text-[#6b6363]">
                INAUGURAL CIRCUITS
              </span>
              <a href="#atlas" className="flex min-h-[36px] items-center hover:text-[#fe0000]">
                01 · Udaipur (UDR)
              </a>
              <a href="#atlas" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                02 · Leh-Ladakh (IXL)
              </a>
              <a href="#atlas" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                03 · Alleppey (COK)
              </a>
              <a href="#atlas" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                04 · Jaipur (JAI)
              </a>
            </div>
            <div className="space-y-1">
              <span className="mb-1.5 block text-[9px] uppercase tracking-[0.22em] text-[#6b6363]">
                HOUSE
              </span>
              <a href="#top" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                Atelier Overview
              </a>
              <a href="#atlas" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                Pan-India Atlas
              </a>
              <a href="#gallery" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                Editorial Plates
              </a>
              <a href="#waitlist" className="block min-h-[36px] py-1.5 hover:text-[#fe0000]">
                Founding Waitlist
              </a>
            </div>
          </div>

          <div className="flex items-start md:col-span-2 md:justify-end">
            <Magnetic strength={0.25}>
              <a
                href="#top"
                onMouseEnter={() => soundEngine.playHoverTick()}
                onClick={() => soundEngine.playScrollTop()}
                aria-label="Back to top"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 text-[#110c0c] transition-colors hover:border-[#fe0000] hover:bg-[#fe0000] hover:text-white"
              >
                <ArrowUp className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div className="py-8 text-center">
          <p className="w-full select-none font-display text-[clamp(3.25rem,12.5vw,11.5rem)] font-extrabold leading-[0.86] tracking-[-0.03em] text-[#fe0000]">
            YESMAD
          </p>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363] sm:flex-row">
          <span>© 2026 YESMAD ATELIER INDIA · ALL RIGHTS RESERVED</span>
          <span className="text-[#fe0000]">DOORS OPENING · SPRING 2027</span>
        </div>
      </div>
    </footer>
  );
}
