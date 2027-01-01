"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Left 6-Source Data Ingestion -> Central Cloud & Database Cylinder Hub (`hero-sources-hub.webp`).
 * Includes subtle pulsing node highlights on the 6 sources and hub.
 */
export function HeroSourcesHub() {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full aspect-[967/725] select-none pointer-events-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-sources-hub.webp`}
        alt="6 isometric data sources (spreadsheet, API cloud, SQL database, folder, streaming lightning, and solar IoT sensor) flowing into a central cloud-database hub"
        width={967}
        height={725}
        className="w-full h-full object-contain"
      />
      <svg viewBox="0 0 967 725" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <filter id="srcGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[
          { cx: 392, cy: 130, color: "#34d399", delay: 0.0 },
          { cx: 244, cy: 204, color: "#38bdf8", delay: 0.5 },
          { cx: 148, cy: 332, color: "#60a5fa", delay: 1.0 },
          { cx: 184, cy: 468, color: "#a78bfa", delay: 0.3 },
          { cx: 304, cy: 562, color: "#38bdf8", delay: 0.8 },
          { cx: 472, cy: 616, color: "#38bdf8", delay: 1.3 },
          { cx: 656, cy: 344, color: "#bae6fd", delay: 0.2 },
        ].map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="4.5"
            fill={n.color}
            filter="url(#srcGlow)"
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Right BI Dashboards & Mobile Analytics Cluster (`hero-bi-output.webp`).
 */
export function HeroBiOutput() {
  return (
    <motion.div
      animate={{ y: [0, 4, 0] }}
      transition={{ duration: 7.0, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      className="relative w-full aspect-[511/530] select-none pointer-events-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-bi-output.webp`}
        alt="3D isometric BI line, bar, scatter, and donut dashboards alongside a translucent analytics smartphone"
        width={511}
        height={530}
        className="w-full h-full object-contain"
      />
      <svg viewBox="0 0 511 530" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <filter id="biGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[
          { cx: 146, cy: 316, color: "#a78bfa", delay: 0.2 },
          { cx: 282, cy: 242, color: "#38bdf8", delay: 0.8 },
          { cx: 382, cy: 452, color: "#a78bfa", delay: 0.5 },
        ].map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="4.2"
            fill={n.color}
            filter="url(#biGlow)"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: n.delay }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Full-width Lower-Edge Pipeline Bridge Connecting Left Cloud-DB Hub -> Right BI Outputs
 * strictly along the bottom track below the centered Hero copy (zero overlap with text).
 */
export function HeroLowerConduitBridge() {
  const paths = [
    { d: "M 320 388 L 320 468 C 320 484, 340 490, 380 490 L 1060 490 C 1095 490, 1118 476, 1142 456", dur: 3.1, delay: 0.0, color: "#38bdf8" },
    { d: "M 334 388 L 334 462 C 334 476, 354 482, 392 482 L 1054 482 C 1088 482, 1112 468, 1138 448", dur: 3.5, delay: 0.7, color: "#60a5fa" },
    { d: "M 348 388 L 348 456 C 348 468, 368 474, 404 474 L 1048 474 C 1082 474, 1106 460, 1134 440", dur: 3.9, delay: 1.4, color: "#8b5cf6" },
  ];

  return (
    <svg
      viewBox="0 0 1440 520"
      preserveAspectRatio="none"
      className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lowerBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="18%" stopColor="#38bdf8" stopOpacity="0.72" />
          <stop offset="40%" stopColor="#0ea5e9" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#6366f1" stopOpacity="0.45" />
          <stop offset="82%" stopColor="#8b5cf6" stopOpacity="0.75" />
        </linearGradient>
        <filter id="lowerPacketGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {paths.map((p, idx) => (
        <g key={idx}>
          <path d={p.d} fill="none" stroke="url(#lowerBridgeGrad)" strokeWidth="1.7" />
          <motion.path
            d={p.d}
            fill="none"
            stroke="url(#lowerBridgeGrad)"
            strokeWidth="2.2"
            strokeDasharray="10 18"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: p.delay * 0.35 }}
          />
          <circle r="3.8" fill={p.color} filter="url(#lowerPacketGlow)">
            <animateMotion dur={`${p.dur}s`} begin={`${p.delay}s`} repeatCount="indefinite" path={p.d} />
          </circle>
        </g>
      ))}
    </svg>
  );
}

export default function HeroDataCoreVisual() {
  return <HeroSourcesHub />;
}
