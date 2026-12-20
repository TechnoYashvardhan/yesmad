"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface VectorProps {
  className?: string;
  accent?: string;
}

interface Point {
  x: number;
  y: number;
}

interface BezierJetlinerProps {
  p0: Point;
  control: Point;
  p1: Point;
  duration?: number;
  loop?: boolean;
  repeatDelay?: number;
  scale?: number;
  accent?: string;
  fill?: string;
  flightKey?: string;
}

/**
 * Continuous 60/120fps quadratic Bezier jetliner driven by a single MotionValue
 * `t: 0 -> 1`. Eliminates keyframe segment stutters completely.
 */
export function BezierJetliner({
  p0,
  control,
  p1,
  duration = 7.5,
  loop = false,
  repeatDelay = 0.6,
  scale = 0.72,
  accent = "#fe0000",
  fill = "#110c0c",
  flightKey = "default",
}: BezierJetlinerProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const t = useMotionValue(0);

  useEffect(() => {
    if (!isClient) return;
    t.set(0);
    const controls = animate(t, 1, {
      duration,
      ease: loop ? [0.25, 0.08, 0.25, 1] : [0.22, 1, 0.36, 1],
      repeat: loop ? Infinity : 0,
      repeatDelay: loop ? repeatDelay : 0,
    });
    return () => controls.stop();
  }, [isClient, t, duration, loop, repeatDelay, flightKey]);

  const x = useTransform(
    t,
    (u) =>
      Math.round(
        ((1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * control.x + u * u * p1.x) *
          100
      ) / 100
  );
  const y = useTransform(
    t,
    (u) =>
      Math.round(
        ((1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * control.y + u * u * p1.y) *
          100
      ) / 100
  );
  const rotate = useTransform(t, (u) => {
    const dx = 2 * (1 - u) * (control.x - p0.x) + 2 * u * (p1.x - control.x);
    const dy = 2 * (1 - u) * (control.y - p0.y) + 2 * u * (p1.y - control.y);
    return Math.round(((Math.atan2(dy, dx) * 180) / Math.PI) * 100) / 100;
  });

  const opacity = useTransform(
    t,
    loop ? [0, 0.08, 0.88, 1] : [0, 0.12, 1],
    loop ? [0, 1, 1, 0] : [0, 1, 0.96]
  );

  const dynamicScale = useTransform(
    t,
    [0, 0.5, 1],
    loop ? [0.85, 1.05, 0.9] : [0.8, 1.12, 0.95]
  );

  if (!isClient) return null;

  return (
    <motion.g
      style={{ x, y, rotate, opacity, scale: dynamicScale }}
      className="will-change-transform"
    >
      <JetlinerSvgGroup scale={scale} fill={fill} accent={accent} />
    </motion.g>
  );
}

/** Raw SVG <g> jetliner paths (32x32 centered at 0,0) for embedding directly inside another SVG */
export function JetlinerSvgGroup({
  scale = 0.72,
  accent = "#fe0000",
  fill = "#110c0c",
}: {
  scale?: number;
  accent?: string;
  fill?: string;
}) {
  return (
    <g transform={`scale(${scale}) translate(-16, -16)`}>
      <path
        d="M30 16 C30 14.8 27.6 14 23.5 14 L18.2 14 L11.5 3.5 L8.8 3.5 L12.4 14 L6.5 14 L3.8 10.2 L2 10.2 L3.7 16 L2 21.8 L3.8 21.8 L6.5 18 L12.4 18 L8.8 28.5 L11.5 28.5 L18.2 18 L23.5 18 C27.6 18 30 17.2 30 16 Z"
        fill={fill}
      />
      <path d="M5.2 16 L2 10.2 L3.8 10.2 L6.6 14.2 Z" fill={accent} />
      <path d="M5.2 16 L2 21.8 L3.8 21.8 L6.6 17.8 Z" fill={accent} />
    </g>
  );
}

/** Sleek top-down / profile commercial jetliner vector for flight animations */
export function JetlinerVector({
  className = "h-5 w-5",
  accent = "#fe0000",
}: VectorProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Fuselage & swept wings pointing East (0 deg) */}
      <path
        d="M30 16 C30 14.8 27.6 14 23.5 14 L18.2 14 L11.5 3.5 L8.8 3.5 L12.4 14 L6.5 14 L3.8 10.2 L2 10.2 L3.7 16 L2 21.8 L3.8 21.8 L6.5 18 L12.4 18 L8.8 28.5 L11.5 28.5 L18.2 18 L23.5 18 C27.6 18 30 17.2 30 16 Z"
        fill="currentColor"
      />
      {/* Signature crimson tail accent */}
      <path d="M5.2 16 L2 10.2 L3.8 10.2 L6.6 14.2 Z" fill={accent} />
      <path d="M5.2 16 L2 21.8 L3.8 21.8 L6.6 17.8 Z" fill={accent} />
    </svg>
  );
}

/** 1. Taj Mahal (Agra) — Architectural fine-line vector */
export function TajMahalVector({
  className = "h-24 w-24",
  accent = "#fe0000",
}: VectorProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Base plinth */}
      <line x1="12" y1="98" x2="108" y2="98" stroke="currentColor" strokeWidth="1.8" />
      <rect x="18" y="90" width="84" height="8" stroke="currentColor" strokeWidth="1.5" />
      {/* Left & Right outer minarets */}
      <path d="M21 90 L23 44 L26 44 L28 90" stroke="currentColor" strokeWidth="1.4" />
      <path d="M22.5 44 L24.5 37 L26.5 44" stroke={accent} strokeWidth="1.3" />
      <path d="M92 90 L94 44 L97 44 L99 90" stroke="currentColor" strokeWidth="1.4" />
      <path d="M93.5 44 L95.5 37 L97.5 44" stroke={accent} strokeWidth="1.3" />
      {/* Inner minarets */}
      <path d="M33 90 L34.5 54 L36.5 54 L38 90" stroke="currentColor" strokeWidth="1.2" />
      <path d="M82 90 L83.5 54 L85.5 54 L87 90" stroke="currentColor" strokeWidth="1.2" />
      {/* Main facade */}
      <rect x="40" y="60" width="40" height="30" stroke="currentColor" strokeWidth="1.6" />
      {/* Central Pishtaq Arch */}
      <path d="M51 90 V72 C51 66 69 66 69 72 V90" stroke={accent} strokeWidth="1.6" />
      <path d="M43 74 V67 C43 64 48 64 48 67 V74 M43 85 V79 C43 76 48 76 48 79 V85" stroke="currentColor" strokeWidth="1.2" />
      <path d="M72 74 V67 C72 64 77 64 77 67 V74 M72 85 V79 C72 76 77 76 77 79 V85" stroke="currentColor" strokeWidth="1.2" />
      {/* Side Chhatri domes */}
      <path d="M44 60 C44 53 50 53 50 60" stroke="currentColor" strokeWidth="1.3" />
      <path d="M70 60 C70 53 76 53 76 60" stroke="currentColor" strokeWidth="1.3" />
      {/* Central Onion Dome & Finial */}
      <path d="M49 60 C45 48 52 36 60 30 C68 36 75 48 71 60" stroke="currentColor" strokeWidth="1.8" />
      <line x1="60" y1="30" x2="60" y2="20" stroke={accent} strokeWidth="1.6" />
      <circle cx="60" cy="24" r="1.5" fill={accent} />
    </svg>
  );
}

/** 2. Hawa Mahal (Jaipur) — Tiered honeycomb jharokha facade */
export function HawaMahalVector({
  className = "h-24 w-24",
  accent = "#D95D39",
}: VectorProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <line x1="16" y1="100" x2="104" y2="100" stroke="currentColor" strokeWidth="1.8" />
      {/* Tier 1 base */}
      <rect x="22" y="80" width="76" height="20" stroke="currentColor" strokeWidth="1.5" />
      {/* Tier 2 */}
      <rect x="28" y="62" width="64" height="18" stroke="currentColor" strokeWidth="1.5" />
      {/* Tier 3 */}
      <rect x="35" y="45" width="50" height="17" stroke="currentColor" strokeWidth="1.5" />
      {/* Tier 4 */}
      <rect x="43" y="30" width="34" height="15" stroke="currentColor" strokeWidth="1.4" />
      {/* Crown Dome */}
      <path d="M48 30 C48 21 72 21 72 30" stroke={accent} strokeWidth="1.7" />
      <line x1="60" y1="22" x2="60" y2="15" stroke={accent} strokeWidth="1.5" />
      {/* Curved Bangla roofs */}
      <path d="M26 62 Q35 57 44 62 M51 62 Q60 56 69 62 M76 62 Q85 57 94 62" stroke={accent} strokeWidth="1.3" />
      <path d="M34 45 Q44 40 54 45 M66 45 Q76 40 86 45" stroke="currentColor" strokeWidth="1.2" />
      {/* Honeycomb Jharokha windows */}
      {[29, 41, 53, 65, 77, 87].map((x) => (
        <path key={`r1-${x}`} d={`M${x} 95 V87 C${x} 84 ${x + 4} 84 ${x + 4} 87 V95`} stroke="currentColor" strokeWidth="1.1" />
      ))}
      {[34, 46, 58, 70, 82].map((x) => (
        <path key={`r2-${x}`} d={`M${x} 76 V68 C${x} 65 ${x + 4} 65 ${x + 4} 68 V76`} stroke={accent} strokeWidth="1.1" />
      ))}
      {[42, 54, 66, 74].map((x) => (
        <path key={`r3-${x}`} d={`M${x} 58 V51 C${x} 48 ${x + 4} 48 ${x + 4} 51 V58`} stroke="currentColor" strokeWidth="1.1" />
      ))}
    </svg>
  );
}

/** 3. India Gate (New Delhi) — Triumphal arch & eternal flame */
export function IndiaGateVector({
  className = "h-24 w-24",
  accent = "#E88B00",
}: VectorProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <line x1="16" y1="100" x2="104" y2="100" stroke="currentColor" strokeWidth="1.8" />
      {/* Stepped top cornice */}
      <rect x="28" y="24" width="64" height="6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="36" y="18" width="48" height="6" stroke={accent} strokeWidth="1.5" />
      <path d="M48 18 C48 12 72 12 72 18" stroke="currentColor" strokeWidth="1.4" />
      {/* Main Monument Pillars */}
      <rect x="28" y="30" width="64" height="70" stroke="currentColor" strokeWidth="1.6" />
      {/* Grand Central Arch */}
      <path d="M46 100 V58 C46 47 74 47 74 58 V100" stroke="currentColor" strokeWidth="1.8" />
      {/* Side Smaller Arches */}
      <path d="M33 88 V76 C33 72 41 72 41 76 V88" stroke={accent} strokeWidth="1.2" />
      <path d="M79 88 V76 C79 72 87 72 87 76 V88" stroke={accent} strokeWidth="1.2" />
      {/* Amar Jawan Flame */}
      <rect x="55" y="92" width="10" height="8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M60 80 C63 85 63 89 60 91 C57 89 57 85 60 80 Z" fill={accent} />
    </svg>
  );
}

/** 4. Gateway of India (Mumbai) — Indo-Saracenic waterfront arch */
export function GatewayOfIndiaVector({
  className = "h-24 w-24",
  accent = "#0D7C66",
}: VectorProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Sea horizon lines */}
      <line x1="12" y1="98" x2="108" y2="98" stroke="currentColor" strokeWidth="1.8" />
      <path d="M22 104 Q40 101 58 104 Q76 107 98 104" stroke={accent} strokeWidth="1.3" />
      {/* Flanking wings */}
      <rect x="18" y="54" width="22" height="44" stroke="currentColor" strokeWidth="1.5" />
      <rect x="80" y="54" width="22" height="44" stroke="currentColor" strokeWidth="1.5" />
      {/* Corner turrets */}
      <rect x="16" y="42" width="6" height="12" stroke="currentColor" strokeWidth="1.3" />
      <path d="M15 42 L19 35 L23 42" stroke={accent} strokeWidth="1.3" />
      <rect x="98" y="42" width="6" height="12" stroke="currentColor" strokeWidth="1.3" />
      <path d="M97 42 L101 35 L105 42" stroke={accent} strokeWidth="1.3" />
      {/* Central tall block + octagonal turrets */}
      <rect x="40" y="34" width="40" height="64" stroke="currentColor" strokeWidth="1.7" />
      <path d="M38 34 L41 24 L44 34 M76 34 L79 24 L82 34" stroke="currentColor" strokeWidth="1.3" />
      {/* Central Dome */}
      <path d="M49 34 C49 21 71 21 71 34" stroke={accent} strokeWidth="1.7" />
      <line x1="60" y1="24" x2="60" y2="17" stroke={accent} strokeWidth="1.4" />
      {/* Grand Pointed Arch */}
      <path d="M47 98 V62 C47 51 60 44 60 44 C60 44 73 51 73 62 V98" stroke={accent} strokeWidth="1.7" />
      {/* Side Arches */}
      <path d="M24 98 V74 C24 68 34 68 34 74 V98" stroke="currentColor" strokeWidth="1.3" />
      <path d="M86 98 V74 C86 68 96 68 96 74 V98" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/** 5. Lotus Temple (New Delhi) — Sculptural unfolding petals */
export function LotusTempleVector({
  className = "h-24 w-24",
  accent = "#1D4ED8",
}: VectorProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <line x1="12" y1="96" x2="108" y2="96" stroke="currentColor" strokeWidth="1.8" />
      {/* Outer petals */}
      <path d="M18 96 C16 74 28 62 42 74" stroke="currentColor" strokeWidth="1.5" />
      <path d="M102 96 C104 74 92 62 78 74" stroke="currentColor" strokeWidth="1.5" />
      {/* Mid petals */}
      <path d="M28 96 C26 60 42 42 54 66" stroke="currentColor" strokeWidth="1.6" />
      <path d="M92 96 C94 60 78 42 66 66" stroke="currentColor" strokeWidth="1.6" />
      {/* Inner crown petals */}
      <path d="M42 96 C40 52 52 28 60 22 C68 28 80 52 78 96" stroke={accent} strokeWidth="1.8" />
      <path d="M51 96 C51 64 56 44 60 36 C64 44 69 64 69 96" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** 6. Konark Sun Chakra & Himalayan Stupa Emblem */
export function SunChakraVector({
  className = "h-24 w-24",
  accent = "#fe0000",
}: VectorProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="60" cy="60" r="34" stroke={accent} strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="60" cy="60" r="10" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="3.5" fill={accent} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = Number((60 + Math.cos(rad) * 10).toFixed(2));
        const y1 = Number((60 + Math.sin(rad) * 10).toFixed(2));
        const x2 = Number((60 + Math.cos(rad) * 42).toFixed(2));
        const y2 = Number((60 + Math.sin(rad) * 42).toFixed(2));
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={deg % 90 === 0 ? accent : "currentColor"}
            strokeWidth={deg % 90 === 0 ? "1.6" : "1.1"}
          />
        );
      })}
    </svg>
  );
}
