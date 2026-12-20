/**
 * Algorithmic Vector Geometry Engine for the YesMad Sovereign Mark.
 * Uses the Golden Ratio (phi = 1.61803398875), Piet Hein's Superellipse
 * (Lame curve |x/a|^n + |y/b|^n = 1, n = 2.75), and deterministic 2-decimal
 * rounding so SSR and browser hydration match identically.
 */

export const PHI = (1 + Math.sqrt(5)) / 2; // 1.61803398875

const r2 = (n: number) => Number(n.toFixed(2));

/**
 * Generates a mathematically smooth Lamé Superellipse SVG path centered at (cx, cy).
 * Used by luxury Swiss & hardware brands for C2-continuous squircle silhouettes.
 */
export function buildSuperellipsePath(
  cx = 50,
  cy = 50,
  rx = 46,
  ry = 46,
  exponent = 2.75,
  steps = 72
): string {
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const x = cx + rx * Math.sign(cosT) * Math.pow(Math.abs(cosT), 2 / exponent);
    const y = cy + ry * Math.sign(sinT) * Math.pow(Math.abs(sinT), 2 / exponent);
    pts.push(`${i === 0 ? "M" : "L"} ${r2(x)} ${r2(y)}`);
  }
  return `${pts.join(" ")} Z`;
}

/**
 * Computes the YesMad "Y-Wing & North Surya" negative-space mark on a 100x100 grid.
 * Encodes four brand pillars in 3 geometric primitives:
 *  1. "Y" Monogram (YesMad)
 *  2. Swept Delta Aviation Wings (Flight Ticketing)
 *  3. Contrail North Needle (Compass / The Art of Travelling)
 *  4. Golden-Ratio Sun Disc / Bindu (Indian Heritage)
 */
export function getYesMadLogoGeometry() {
  const cx = 50;
  // Golden-ratio derived anchor hierarchy
  const topY = r2(50 - 48 / PHI); // 20.33 -> crisp upper shoulder
  const shoulderOut = r2(50 - 62 / PHI); // 11.68 -> wingspan outer tip
  const shoulderIn = r2(shoulderOut + 22 / PHI); // 25.28 -> wingtip chord width
  const waistY = r2(50 + 6 / PHI); // 53.71 -> golden waist confluence
  const gapHalf = r2(4.4 / PHI); // 2.72 -> negative-space contrail channel
  const stemHalf = r2(gapHalf + 14.5 / PHI); // 11.68 -> structural fuselage stem
  const tailY = r2(50 + 64 / PHI); // 89.55 -> bottom rudder apex
  const tailBevelY = r2(tailY - 12 / PHI); // 82.13 -> aerodynamic tail bevel

  const leftEdge = r2(cx - stemHalf);
  const leftInner = r2(cx - gapHalf);
  const rightInner = r2(cx + gapHalf);
  const rightEdge = r2(cx + stemHalf);

  const rightOut = r2(100 - shoulderOut);
  const rightIn = r2(100 - shoulderIn);

  // Left Wing + Fuselage Half (Cubic Bezier sweep with golden handle tension)
  const leftWingPath = [
    `M ${shoulderOut} ${topY}`,
    `L ${shoulderIn} ${topY}`,
    `C ${r2(shoulderIn + 6)} ${r2(topY + 15)}, ${r2(leftInner - 9)} ${r2(waistY - 6)}, ${leftInner} ${waistY}`,
    `L ${leftInner} ${tailY}`,
    `L ${leftEdge} ${tailBevelY}`,
    `L ${leftEdge} ${r2(waistY + 4)}`,
    `C ${r2(leftEdge - 13)} ${r2(waistY - 5)}, ${r2(shoulderOut + 4)} ${r2(topY + 16)}, ${shoulderOut} ${topY}`,
    "Z",
  ].join(" ");

  // Mirrored Right Wing + Fuselage Half
  const rightWingPath = [
    `M ${rightOut} ${topY}`,
    `L ${rightIn} ${topY}`,
    `C ${r2(rightIn - 6)} ${r2(topY + 15)}, ${r2(rightInner + 9)} ${r2(waistY - 6)}, ${rightInner} ${waistY}`,
    `L ${rightInner} ${tailY}`,
    `L ${rightEdge} ${tailBevelY}`,
    `L ${rightEdge} ${r2(waistY + 4)}`,
    `C ${r2(rightEdge + 13)} ${r2(waistY - 5)}, ${r2(rightOut - 4)} ${r2(topY + 16)}, ${rightOut} ${topY}`,
    "Z",
  ].join(" ");

  // Golden-ratio North Sun / Bindu hovering cleanly inside the Y cradle
  const sunCenterY = r2(topY + 9 / PHI); // 25.89
  const sunRadius = r2(12.2 / PHI); // 7.54

  // Superellipse outer cartouche for app icon / badge / preloader
  const squirclePath = buildSuperellipsePath(50, 50, 46, 46, 2.75, 72);

  // Mathematical construction circles for blueprint & preloader
  const goldenCircles = [
    { cx: 50, cy: 50, r: 46 },
    { cx: 50, cy: 50, r: r2(46 / PHI) }, // 28.43
    { cx: 50, cy: 50, r: r2(46 / (PHI * PHI)) }, // 17.57
    { cx: 50, cy: sunCenterY, r: sunRadius },
  ];

  return {
    squirclePath,
    leftWingPath,
    rightWingPath,
    sun: { cx: 50, cy: sunCenterY, r: sunRadius },
    goldenCircles,
  };
}

export const YESMAD_LOGO_GEOMETRY = getYesMadLogoGeometry();
