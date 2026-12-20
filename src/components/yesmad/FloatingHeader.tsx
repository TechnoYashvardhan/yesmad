"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { VolumeX } from "lucide-react";
import { AnimateNumber, Magnetic } from "@/components/motion-plus";
import { soundEngine } from "@/lib/sound";

const LAUNCH_ISO = "2027-03-01T00:00:00+05:30";

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function FloatingHeader() {
  const [soundOn, setSoundOn] = useState(false);
  const [countdown, setCountdown] = useState<Countdown>({
    days: 73,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(setSoundOn);
    const target = new Date(LAUNCH_ISO).getTime();

    const update = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setCountdown({ days, hours, minutes, seconds });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => {
      unsubscribe();
      clearInterval(timer);
    };
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-black/8 bg-white/88 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 md:px-10">
        {/* Brand Identity */}
        <a
          href="#top"
          onClick={() => soundEngine.playClick(520)}
          className="group flex items-center gap-3"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#fe0000]/30 bg-white transition-transform duration-500 group-hover:rotate-90">
            <svg viewBox="0 0 32 32" className="h-5 w-5">
              <path
                d="M16 3 L19 13 L29 16 L19 19 L16 29 L13 19 L3 16 L13 13 Z"
                fill="#fe0000"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-[0.2em] text-[#110c0c]">
              YESMAD
            </span>
            <span className="mt-0.5 font-serif text-[12px] italic tracking-normal text-[#fe0000]">
              The Art of Travelling
            </span>
          </div>
        </a>

        {/* Quiet Editorial Dispatch Countdown */}
        <div className="hidden items-center gap-3 border-x border-black/10 px-5 py-1 xl:flex">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]">
            INAUGURAL DISPATCH · SPRING 2027
          </span>
          <span className="h-3 w-px bg-black/15" />
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#110c0c]">
            <span>
              <AnimateNumber value={countdown.days} padZero={2} duration={0.3} />
              D
            </span>
            <span className="text-[#fe0000]">:</span>
            <span>
              <AnimateNumber value={countdown.hours} padZero={2} duration={0.3} />
              H
            </span>
            <span className="text-[#fe0000]">:</span>
            <span>
              <AnimateNumber
                value={countdown.minutes}
                padZero={2}
                duration={0.3}
              />
              M
            </span>
            <span className="text-[#fe0000]">:</span>
            <span className="text-[#fe0000]">
              <AnimateNumber
                value={countdown.seconds}
                padZero={2}
                duration={0.25}
              />
              S
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={toggleSound}
            onMouseEnter={() => soundEngine.playHoverTick()}
            aria-label={soundOn ? "Mute interface sound" : "Enable interface sound"}
            className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              soundOn
                ? "border-[#fe0000]/40 bg-[#fe0000]/[0.06] text-[#fe0000]"
                : "border-black/10 text-[#110c0c] hover:border-[#fe0000] hover:text-[#fe0000]"
            }`}
          >
            {soundOn ? (
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {[0.1, 0.25, 0.15, 0.3].map((delay, idx) => (
                  <motion.span
                    key={idx}
                    className="w-[2px] rounded-full bg-[#fe0000]"
                    animate={{ height: ["4px", "12px", "6px", "13px", "4px"] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </span>
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#6b6363]" />
            )}
            <span className="hidden sm:inline">
              {soundOn ? "SOUND ON" : "SOUND OFF"}
            </span>
          </button>

          <Magnetic strength={0.2}>
            <a
              href="#waitlist"
              onMouseEnter={() => soundEngine.playHoverTick()}
              onClick={() => soundEngine.playClick(620)}
              className="inline-flex items-center gap-2 rounded-full bg-[#fe0000] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white shadow-[0_8px_24px_rgba(254,0,0,0.24)] transition-colors hover:bg-[#d40000]"
            >
              <span>CLAIM PASS</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}
