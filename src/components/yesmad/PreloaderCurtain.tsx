"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { AnimateNumber } from "@/components/motion-plus";
import { soundEngine } from "@/lib/sound";

interface PreloaderCurtainProps {
  onComplete?: () => void;
}

export function PreloaderCurtain({ onComplete }: PreloaderCurtainProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(38), 140);
    const t2 = setTimeout(() => setProgress(76), 480);
    const t3 = setTimeout(() => setProgress(100), 860);
    const t4 = setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 1450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[999] flex flex-col justify-between bg-white px-6 py-8 md:px-12 md:py-10"
        >
          {/* Top hairline meta */}
          <div className="flex items-center justify-between border-b border-black/10 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#6b6363]">
            <span>YESMAD · INAUGURAL EDITION</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.setEnabled(true);
                  setDone(true);
                  onComplete?.();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#fe0000] transition-opacity hover:opacity-80"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>ENTER WITH SOUND</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDone(true);
                  onComplete?.();
                }}
                className="cursor-pointer transition-colors hover:text-[#fe0000]"
              >
                SKIP →
              </button>
            </div>
          </div>

          {/* Center geometric compass-lotus emblem */}
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <motion.svg
                viewBox="0 0 120 120"
                className="h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              >
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#fe0000"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#110c0c"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M60 8 L68 52 L112 60 L68 68 L60 112 L52 68 L8 60 L52 52 Z"
                  fill="none"
                  stroke="#fe0000"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.svg>
              <span className="absolute h-2.5 w-2.5 rounded-full bg-[#fe0000]" />
            </div>

            <div className="text-center">
              <p className="font-display text-2xl font-bold tracking-[0.26em] text-[#110c0c] md:text-3xl">
                YESMAD
              </p>
              <p className="mt-1.5 font-serif text-lg italic tracking-wide text-[#fe0000]">
                The Art of Travelling
              </p>
            </div>
          </div>

          {/* Bottom live progress meter */}
          <div className="space-y-3">
            <div className="h-[2px] w-full overflow-hidden bg-black/10">
              <motion.div
                className="h-full bg-[#fe0000]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#110c0c]">
              <span>CALIBRATING PAN-INDIA ARCHIVE</span>
              <span className="text-[#fe0000]">
                <AnimateNumber value={progress} padZero={3} suffix="%" />
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
