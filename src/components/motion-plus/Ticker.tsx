"use client";

import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

interface TickerProps {
  items: string[];
  baseVelocity?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: React.ReactNode;
}

/**
 * Motion+ style infinite scroll-velocity-reactive Ticker.
 * Accelerates dynamically with page scroll velocity and decelerates smoothly on hover.
 */
export function Ticker({
  items,
  baseVelocity = 2.4,
  reverse = false,
  className = "",
  itemClassName = "",
  separator = <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-current opacity-60" />,
}: TickerProps) {
  const baseX = useMotionValue(0);
  const hoverFactor = useRef(1);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });

  const velocityMultiplier = useTransform(
    smoothVelocity,
    [-2000, 0, 2000],
    [3.2, 1, 3.2]
  );

  const direction = reverse ? 1 : -1;

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const speed = baseVelocity * velocityMultiplier.get() * hoverFactor.current;
    let next = baseX.get() + direction * speed * dt;

    // Wrap cleanly between -50% and 0% (since content is duplicated twice)
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const renderTrack = (copyIndex: number) => (
    <div key={copyIndex} className="flex shrink-0 items-center">
      {items.map((text, idx) => (
        <span
          key={`${copyIndex}-${idx}`}
          className={`inline-flex items-center whitespace-nowrap ${itemClassName}`}
        >
          <span>{text}</span>
          {separator}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`overflow-hidden select-none ${className}`}
      onMouseEnter={() => {
        hoverFactor.current = 0.25;
      }}
      onMouseLeave={() => {
        hoverFactor.current = 1;
      }}
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        {renderTrack(0)}
        {renderTrack(1)}
      </motion.div>
    </div>
  );
}
