"use client";

import React from "react";
import { motion } from "motion/react";
import { YESMAD_LOGO_GEOMETRY } from "@/lib/logo-geometry";

interface YesMadLogoProps {
  className?: string;
  /**
   * "mark": Pure negative-space Y-Wing + Crimson North Sun on transparent background
   * "seal": Enclosed inside the Golden-Ratio Superellipse border
   * "crimson-badge": White Y-Wing + Sun inside a solid #FE0000 Superellipse
   */
  variant?: "mark" | "seal" | "crimson-badge";
  animated?: boolean;
}

export function YesMadLogo({
  className = "h-8 w-8",
  variant = "seal",
  animated = false,
}: YesMadLogoProps) {
  const { squirclePath, leftWingPath, rightWingPath, sun } =
    YESMAD_LOGO_GEOMETRY;

  const isCrimsonBadge = variant === "crimson-badge";
  const wingFill = isCrimsonBadge ? "#FFFFFF" : "#110C0C";
  const sunFill = isCrimsonBadge ? "#FFFFFF" : "#FE0000";

  if (animated) {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        {variant !== "mark" && (
          <motion.path
            d={squirclePath}
            fill={isCrimsonBadge ? "#FE0000" : "none"}
            stroke="#FE0000"
            strokeOpacity={isCrimsonBadge ? 1 : 0.35}
            strokeWidth="2.2"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
        <motion.path
          d={leftWingPath}
          fill={wingFill}
          initial={{ opacity: 0, x: -6, y: 6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d={rightWingPath}
          fill={wingFill}
          initial={{ opacity: 0, x: 6, y: 6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.circle
          cx={sun.cx}
          cy={sun.cy}
          r={sun.r}
          fill={sunFill}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 340,
            damping: 20,
            delay: 0.35,
          }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {variant !== "mark" && (
        <path
          d={squirclePath}
          fill={isCrimsonBadge ? "#FE0000" : "#FFFFFF"}
          stroke="#FE0000"
          strokeOpacity={isCrimsonBadge ? 1 : 0.32}
          strokeWidth="2.2"
        />
      )}
      <path d={leftWingPath} fill={wingFill} />
      <path d={rightWingPath} fill={wingFill} />
      <circle cx={sun.cx} cy={sun.cy} r={sun.r} fill={sunFill} />
    </svg>
  );
}
