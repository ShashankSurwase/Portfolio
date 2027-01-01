"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Ultra-wide transparent RGBA Data Engineering Pipeline Backdrop (`hero-telemetry-banner.webp`, 1344x756):
 * - Left: Green spreadsheet, cloud node, dual DBs & microchip pads streaming into concentric Cloud-DB hub.
 * - Center: Open deep dark space above faint horizontal cyan-to-violet conduits along the lower edge.
 * - Right: Glowing BI line, bar, scatter & donut dashboards + translucent mobile analytics smartphone.
 * - Layered with precision-locked 1344x756 animated telemetry packets traveling left-to-right.
 */
export function HeroConnectedBackdrop() {
  // Exact 1344x756 paths matching hero-telemetry-banner.webp conduits
  const leftToHub = [
    { path: "M 284 192 C 330 226, 352 292, 378 360", dur: 2.3, delay: 0.0, color: "#38bdf8" },
    { path: "M 168 266 C 242 298, 286 358, 354 388", dur: 2.5, delay: 0.5, color: "#34d399" },
    { path: "M 136 382 C 218 398, 282 402, 346 410", dur: 2.1, delay: 0.9, color: "#38bdf8" },
    { path: "M 172 512 C 254 486, 294 452, 354 434", dur: 2.6, delay: 0.3, color: "#60a5fa" },
    { path: "M 248 568 C 294 532, 326 486, 368 448", dur: 2.4, delay: 0.7, color: "#38bdf8" },
  ];

  const lowerConduits = [
    {
      path: "M 384 504 L 384 568 C 384 584, 404 590, 440 590 L 842 590 C 895 590, 916 530, 944 434",
      dur: 3.4,
      delay: 0.0,
      color: "#38bdf8",
    },
    {
      path: "M 398 504 L 398 566 C 398 580, 418 584, 456 584 L 856 584 C 950 584, 1054 510, 1068 378",
      dur: 3.8,
      delay: 0.7,
      color: "#60a5fa",
    },
    {
      path: "M 412 504 L 412 562 C 412 574, 434 578, 472 578 L 872 578 C 972 578, 1046 616, 1154 544",
      dur: 4.1,
      delay: 1.4,
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="relative w-full aspect-[1344/756] select-none pointer-events-none">
      {/* Seamless Transparent RGBA Telemetry Banner */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-telemetry-banner.webp`}
        alt="3D isometric data pipeline: left data sources into cloud-database hub, lower conduits across dark center, into right BI dashboards and mobile analytics"
        width={1344}
        height={756}
        className="w-full h-full object-contain"
      />

      {/* Precision-Locked Animated Telemetry Packets (1344 x 756) */}
      <svg
        viewBox="0 0 1344 756"
        className="absolute inset-0 w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="telemetryGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Sources -> Cloud-DB Hub Packets */}
        {leftToHub.map((p, i) => (
          <circle key={`l-${i}`} r="3.4" fill={p.color} filter="url(#telemetryGlow)">
            <animateMotion dur={`${p.dur}s`} begin={`${p.delay}s`} repeatCount="indefinite" path={p.path} />
          </circle>
        ))}

        {/* Cloud-DB Hub -> Lower Horizontal Conduits -> Right BI & Smartphone Packets */}
        {lowerConduits.map((p, i) => (
          <circle key={`b-${i}`} r="4.0" fill={p.color} filter="url(#telemetryGlow)">
            <animateMotion dur={`${p.dur}s`} begin={`${p.delay}s`} repeatCount="indefinite" path={p.path} />
          </circle>
        ))}

        {/* Subtle Breathing Glints on Hub & Output Terminals */}
        {[
          { cx: 406, cy: 364, color: "#38bdf8", delay: 0.0 },
          { cx: 944, cy: 434, color: "#a78bfa", delay: 0.6 },
          { cx: 1068, cy: 378, color: "#38bdf8", delay: 1.1 },
          { cx: 1154, cy: 544, color: "#a78bfa", delay: 0.3 },
        ].map((n, idx) => (
          <motion.circle
            key={idx}
            cx={n.cx}
            cy={n.cy}
            r="4.2"
            fill={n.color}
            filter="url(#telemetryGlow)"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: n.delay }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function HeroDataCoreVisual() {
  return <HeroConnectedBackdrop />;
}
