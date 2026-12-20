"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Volume2, X } from "lucide-react";
import { soundEngine } from "@/lib/sound";

export function SoundPrompt() {
  const [visible, setVisible] = useState(false);
  const [soundOn, setSoundOn] = useState(soundEngine.enabled);

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe((next) => {
      setSoundOn(next);
      if (next) setVisible(false);
    });

    const timer = setTimeout(() => {
      if (!soundEngine.enabled) setVisible(true);
    }, 1800);

    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  if (soundOn) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/12 bg-white/95 p-1.5 pl-4 shadow-[0_14px_40px_rgba(17,12,12,0.16)] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fe0000] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fe0000]" />
          </span>

          <button
            type="button"
            onClick={() => {
              soundEngine.setEnabled(true);
              setVisible(false);
            }}
            className="flex cursor-pointer items-center gap-2 pr-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#110c0c] transition-colors hover:text-[#fe0000]"
          >
            <Volume2 className="h-3.5 w-3.5 text-[#fe0000]" />
            <span>Enable Atelier Sound</span>
          </button>

          <button
            type="button"
            aria-label="Dismiss sound prompt"
            onClick={() => setVisible(false)}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/[0.05] text-[#6b6363] transition-colors hover:bg-black/10 hover:text-[#110c0c]"
          >
            <X className="h-3 w-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
