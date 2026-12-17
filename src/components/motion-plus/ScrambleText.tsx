"use client";

import React, { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789°·/";

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
  scrambleOnHover?: boolean;
}

/**
 * Motion+ style ScrambleText cipher decoder.
 * Smoothly decodes coordinates, aviation codes, and serial numbers
 * whenever the target `text` updates or on pointer hover.
 */
export function ScrambleText({
  text,
  className = "",
  durationMs = 460,
  scrambleOnHover = false,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const [triggerCount, setTriggerCount] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const start = performance.now();
    const target = text;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealedCount = Math.floor(progress * target.length);

      let next = "";
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === " " || ch === "·" || ch === "-") {
          next += ch;
        } else if (i < revealedCount) {
          next += ch;
        } else {
          const glyphIndex =
            Math.floor((now * 0.08 + i * 7) % GLYPHS.length);
          next += GLYPHS[glyphIndex];
        }
      }

      setDisplay(next);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [text, durationMs, triggerCount]);

  return (
    <span
      className={className}
      onMouseEnter={
        scrambleOnHover ? () => setTriggerCount((c) => c + 1) : undefined
      }
    >
      {display}
    </span>
  );
}
