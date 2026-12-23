"use client";

import React, { useEffect, useRef } from "react";

// Brightness of a blurred circle from its centre to its faded edge,
// as fractions of the fill opacity (computed for the original sizes).
const GLOW_FALLOFF: [number, number][] = [
  [0, 0.83], [10, 0.8], [20, 0.71], [30, 0.575], [40, 0.42],
  [50, 0.27], [60, 0.15], [70, 0.07], [80, 0.028], [90, 0.01],
];

const glow = (rgb: string, alpha: number) =>
  `radial-gradient(closest-side, ${GLOW_FALLOFF.map(
    ([pct, f]) => `rgba(${rgb},${+(alpha * f).toFixed(4)}) ${pct}%`
  ).join(", ")}, transparent 100%)`;

export const PageBackground: React.FC = () => {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      // Normalize to -1..1
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      // Start the loop on demand; it stops itself once the orbs catch up.
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const animate = () => {
      // Smooth lerp
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate(${currentX * -40}px, ${currentY * -40}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate(${currentX * 30}px, ${currentY * 30}px)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translate(${currentX * 20}px, ${currentY * 20}px) translate(-50%, -50%)`;
      }
      const settled =
        Math.abs(targetX - currentX) < 0.001 && Math.abs(targetY - currentY) < 0.001;
      rafId = settled ? 0 : requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse at top, #06152d 0%, #031021 15%, #020b18 35%, #01050f 65%, #000308 100%)",
      }}
    >
      {/* Glows: drawn as gradients matching the old blurred circles
          (same centre, colour and falloff), without a blur filter, which was
          the most expensive thing to paint on the page. */}

      {/* Top Left Glow (was 700px blue-600/10, blur 180px) — moves opposite to mouse */}
      <div
        ref={orb1Ref}
        className="absolute"
        style={{ top: -628, left: -628, width: 1636, height: 1636, background: glow("21,93,252", 0.1) }}
      />

      {/* Bottom Right Glow (was 650px sky-500/10, blur 180px) — moves with mouse */}
      <div
        ref={orb2Ref}
        className="absolute"
        style={{ bottom: -676, right: -628, width: 1586, height: 1586, background: glow("0,166,244", 0.1) }}
      />

      {/* Center Glow (was 800px indigo-500/5, blur 220px) — subtle drift */}
      <div
        ref={orb3Ref}
        className="absolute left-1/2 top-1/2"
        style={{ width: 1944, height: 1944, background: glow("97,95,255", 0.05), transform: "translate(-50%, -50%)" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.2,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Noise Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          // Tile the 256px noise instead of generating it at full-screen size.
          backgroundSize: "256px 256px",
          mixBlendMode: "overlay",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle, transparent 30%, rgba(0,0,0,0.35) 75%, rgba(0,0,0,0.8) 100%)",
        }}
      />
    </div>
  );
};

export default PageBackground;
