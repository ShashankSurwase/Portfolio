"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Ultra-Wide 1884x756 Seamless Single-Render RGBA Pipeline Banner (`hero-unified-pipeline.webp`):
 * - Identical 3D isometric line weight, perspective, and neon glassmorphism from left to right.
 * - Wide uncluttered dark center (`x: 32%..68%, y: 0%..72%`) keeps all Hero typography 100% clear.
 * - Precision-locked animated glowing telemetry packets travel inside the 3D conduits left-to-right.
 */
export function HeroUnifiedArchitecture() {
  // Exact 1884x756 coordinates matching hero-unified-pipeline.webp
  const packets = [
    { path: "M 284 192 C 330 226, 352 292, 378 360", dur: 2.3, delay: 0.0, color: "#38bdf8" },
    { path: "M 168 266 C 242 298, 286 358, 354 388", dur: 2.5, delay: 0.6, color: "#34d399" },
    { path: "M 172 512 C 254 486, 294 452, 354 434", dur: 2.6, delay: 0.3, color: "#60a5fa" },
    {
      path: "M 384 504 L 384 568 C 384 584, 404 590, 440 590 L 1382 590 C 1435 590, 1456 530, 1484 434",
      dur: 3.8,
      delay: 0.0,
      color: "#38bdf8",
    },
    {
      path: "M 398 504 L 398 566 C 398 580, 418 584, 456 584 L 1396 584 C 1490 584, 1594 510, 1608 378",
      dur: 4.2,
      delay: 0.8,
      color: "#60a5fa",
    },
    {
      path: "M 412 504 L 412 562 C 412 574, 434 578, 472 578 L 1412 578 C 1512 578, 1586 616, 1694 544",
      dur: 4.5,
      delay: 1.6,
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="hidden lg:flex pointer-events-none absolute inset-0 z-0 items-center justify-center px-2 xl:px-4 pt-6">
      <div className="relative w-full max-w-[1620px] aspect-[1884/756]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE}/hero-unified-pipeline.webp`}
          alt="Ultra-wide 3D isometric data pipeline connecting left data sources and cloud hub seamlessly across lower conduits to right BI dashboards and smartphone"
          width={1884}
          height={756}
          className="w-full h-full object-contain"
        />

        {/* Animated Telemetry Packets Locked Inside the 3D Conduits */}
        <svg
          viewBox="0 0 1884 756"
          className="absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="ultraPacketGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {packets.map((p, i) => (
            <circle key={i} r="4" fill={p.color} filter="url(#ultraPacketGlow)">
              <animateMotion dur={`${p.dur}s`} begin={`${p.delay}s`} repeatCount="indefinite" path={p.path} />
            </circle>
          ))}

          {/* Subtle Breathing Glints on Hub & Output Terminals */}
          {[
            { cx: 406, cy: 364, color: "#38bdf8", delay: 0.0 },
            { cx: 1484, cy: 434, color: "#a78bfa", delay: 0.6 },
            { cx: 1608, cy: 378, color: "#38bdf8", delay: 1.1 },
            { cx: 1694, cy: 544, color: "#a78bfa", delay: 0.3 },
          ].map((n, idx) => (
            <motion.circle
              key={idx}
              cx={n.cx}
              cy={n.cy}
              r="4.2"
              fill={n.color}
              filter="url(#ultraPacketGlow)"
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
              style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

/** Mobile / Tablet Full Pipeline View (<lg) */
export function HeroMobilePipeline() {
  return (
    <div className="relative w-full aspect-[1884/756] select-none pointer-events-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-unified-pipeline.webp`}
        alt="End-to-end 3D isometric data pipeline from sources to BI dashboards and mobile app"
        width={1884}
        height={756}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export default function HeroDataCoreVisual() {
  return <HeroUnifiedArchitecture />;
}
