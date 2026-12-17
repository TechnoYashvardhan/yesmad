"use client";

import React from "react";
import { motion } from "motion/react";

interface SplitTextProps {
  text: string;
  className?: string;
  mode?: "words" | "chars";
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "view";
}

/**
 * Motion+ style masked SplitText component with generous descender bleed
 * (`pb-[0.24em] -mb-[0.24em]`) so letters like g, y, p, q, j are never clipped.
 */
export function SplitText({
  text,
  className = "",
  mode = "words",
  delay = 0,
  stagger = 0.055,
  trigger = "view",
}: SplitTextProps) {
  const segments = mode === "chars" ? text.split("") : text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: "125%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.78,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const motionProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : {
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, amount: 0.15 },
        };

  return (
    <motion.span
      variants={containerVariants}
      {...motionProps}
      className={`inline-flex flex-wrap gap-y-[0.06em] ${
        mode === "words" ? "gap-x-[0.28em]" : ""
      } ${className}`}
      aria-label={text}
    >
      {segments.map((segment, i) => (
        <span
          key={`${segment}-${i}`}
          className="inline-block overflow-hidden pt-[0.08em] -mt-[0.08em] pb-[0.24em] -mb-[0.24em] pr-[0.04em] -mr-[0.04em] align-bottom"
        >
          <motion.span variants={itemVariants} className="inline-block">
            {segment === " " ? "\u00A0" : segment}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
