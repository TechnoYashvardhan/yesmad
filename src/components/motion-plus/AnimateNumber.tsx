"use client";

import React, { useEffect, useState } from "react";
import { animate, useMotionValue } from "motion/react";

interface AnimateNumberProps {
  value: number;
  className?: string;
  duration?: number;
  padZero?: number;
  suffix?: string;
  prefix?: string;
  format?: Intl.NumberFormatOptions;
}

/**
 * Motion+ style spring/easing AnimateNumber component.
 * Animates numeric transitions cleanly without layout jitter using tabular-nums.
 */
export function AnimateNumber({
  value,
  className = "",
  duration = 0.75,
  padZero,
  suffix = "",
  prefix = "",
  format,
}: AnimateNumberProps) {
  const motionVal = useMotionValue(value);
  const [rendered, setRendered] = useState<string>(() =>
    formatValue(value, padZero, format)
  );

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setRendered(formatValue(latest, padZero, format));
      },
    });
    return () => controls.stop();
  }, [value, duration, padZero, format, motionVal]);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {rendered}
      {suffix}
    </span>
  );
}

function formatValue(
  val: number,
  padZero?: number,
  format?: Intl.NumberFormatOptions
) {
  const rounded = Math.round(val);
  if (format) {
    return new Intl.NumberFormat("en-IN", format).format(rounded);
  }
  if (padZero) {
    return String(rounded).padStart(padZero, "0");
  }
  return String(rounded);
}
