"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Unified 1440x520 SVG Pipeline Canvas:
 * Renders BOTH `hero-sources-hub.webp` (left 0..385) and `hero-bi-output.webp` (right 1050..1440)
 * inside the exact same coordinate space as the lower-edge glowing conduits,
 * guaranteeing pixel-accurate connections and zero overlap with the center column (410..1030).
 */
export function HeroUnifiedArchitecture() {
  const conduits = [
    {
      d: "M 248 278 L 248 446 C 248 462, 266 468, 294 468 L 1018 468 C 1044 468, 1060 448, 1078 438",
      dur: 3.1,
      delay: 0.0,
      color: "#38bdf8",
    },
    {
      d: "M 262 278 L 262 438 C 262 454, 280 460, 306 460 L 1014 460 C 1040 460, 1056 440, 1075 430",
      dur: 3.5,
      delay: 0.7,
      color: "#60a5fa",
    },
    {
      d: "M 276 278 L 276 430 C 276 446, 294 452, 318 452 L 1010 452 C 1036 452, 1052 432, 1072 422",
      dur: 3.9,
      delay: 1.4,
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="hidden lg:flex pointer-events-none absolute inset-0 z-0 items-center justify-center px-3 xl:px-6 pt-10">
      <svg
        viewBox="0 0 1440 520"
        className="w-full max-w-[1540px] h-auto overflow-visible"
        role="img"
        aria-label="3D isometric data pipeline connecting 6 data sources through a cloud-database hub along glowing conduits to BI dashboards and mobile analytics"
      >
        <defs>
          <linearGradient id="unifiedBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="16%" stopColor="#38bdf8" stopOpacity="0.88" />
            <stop offset="38%" stopColor="#0ea5e9" stopOpacity="0.62" />
            <stop offset="62%" stopColor="#6366f1" stopOpacity="0.62" />
            <stop offset="84%" stopColor="#8b5cf6" stopOpacity="0.90" />
          </linearGradient>
          <filter id="unifiedPacketGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Continuous Lower-Edge Glowing Conduits (Start Inside Left Ring -> Plug Into Right BI Tail) */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {conduits.map((c, idx) => (
            <g key={idx}>
              <path d={c.d} stroke="url(#unifiedBridgeGrad)" strokeWidth="2.0" />
              <motion.path
                d={c.d}
                stroke="url(#unifiedBridgeGrad)"
                strokeWidth="2.6"
                strokeDasharray="12 20"
                animate={{ strokeDashoffset: [32, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: c.delay * 0.35 }}
              />
              <circle r="4.2" fill={c.color} filter="url(#unifiedPacketGlow)">
                <animateMotion dur={`${c.dur}s`} begin={`${c.delay}s`} repeatCount="indefinite" path={c.d} />
              </circle>
            </g>
          ))}
        </g>

        {/* Left Cluster: 6 Data Sources -> Cloud & Database Hub (x: 0..385) */}
        <image
          href={`${BASE}/hero-sources-hub.webp`}
          x="0"
          y="78"
          width="385"
          height="289"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Right Cluster: BI Dashboards & Smartphone (x: 1050..1440) */}
        <image
          href={`${BASE}/hero-bi-output.webp`}
          x="1050"
          y="64"
          width="390"
          height="404"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Subtle Breathing Glints on Left Sources, Hub & Right Output Nodes */}
        {[
          { cx: 156, cy: 130, color: "#34d399", delay: 0.0 },
          { cx: 97, cy: 160, color: "#38bdf8", delay: 0.5 },
          { cx: 261, cy: 215, color: "#bae6fd", delay: 0.2 },
          { cx: 1162, cy: 304, color: "#a78bfa", delay: 0.6 },
          { cx: 1265, cy: 248, color: "#38bdf8", delay: 1.1 },
          { cx: 1342, cy: 408, color: "#a78bfa", delay: 0.4 },
        ].map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="4.2"
            fill={n.color}
            filter="url(#unifiedPacketGlow)"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </div>
  );
}

/** Standalone Mobile Views (<lg) */
export function HeroSourcesHub() {
  return (
    <div className="relative w-full aspect-[967/725] select-none pointer-events-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-sources-hub.webp`}
        alt="6 isometric data sources flowing into a central cloud-database hub"
        width={967}
        height={725}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export function HeroBiOutput() {
  return (
    <div className="relative w-full aspect-[511/530] select-none pointer-events-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-bi-output.webp`}
        alt="3D isometric BI dashboards and mobile analytics smartphone"
        width={511}
        height={530}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export default function HeroDataCoreVisual() {
  return <HeroUnifiedArchitecture />;
}
