"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Unified 1560x520 SVG Pipeline Canvas:
 * - Left (`x: 0..445`): Enlarged 6-source ingestion -> Cloud & Database hub (`hero-sources-hub.webp`).
 * - Right (`x: 1105..1560`): Enlarged BI Dashboards & Smartphone (`hero-bi-output.webp`).
 * - Smooth volumetric S-curve neon telemetry streams connecting Left Cloud-DB Hub -> Right BI Outputs
 *   along a natural arc below the centered Hero copy (zero overlap with `x: 465..1095`).
 */
export function HeroUnifiedArchitecture() {
  const streams = [
    {
      d: "M 318 292 C 420 385, 510 442, 780 446 C 1030 450, 1085 432, 1170 404",
      dur: 3.4,
      delay: 0.0,
      color: "#38bdf8",
    },
    {
      d: "M 306 306 C 415 408, 520 456, 780 458 C 1035 460, 1095 446, 1185 418",
      dur: 3.9,
      delay: 1.0,
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="hidden lg:flex pointer-events-none absolute inset-0 z-0 items-center justify-center px-2 xl:px-5 pt-8">
      <svg
        viewBox="0 0 1560 520"
        className="w-full max-w-[1620px] h-auto overflow-visible"
        role="img"
        aria-label="3D isometric data pipeline connecting 6 data sources through a cloud-database hub to BI dashboards and mobile analytics"
      >
        <defs>
          <linearGradient id="smoothStreamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="15%" stopColor="#38bdf8" stopOpacity="0.0" />
            <stop offset="22%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#0ea5e9" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#6366f1" stopOpacity="0.38" />
            <stop offset="76%" stopColor="#8b5cf6" stopOpacity="0.88" />
            <stop offset="84%" stopColor="#8b5cf6" stopOpacity="0.0" />
          </linearGradient>
          <filter id="beamBlur" x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="unifiedPacketGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Cluster: Enlarged 6 Data Sources -> Cloud & Database Hub (x: 0..445) */}
        <image
          href={`${BASE}/hero-sources-hub.webp`}
          x="0"
          y="58"
          width="445"
          height="334"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Right Cluster: Enlarged BI Dashboards & Smartphone (x: 1105..1560) */}
        <image
          href={`${BASE}/hero-bi-output.webp`}
          x="1105"
          y="36"
          width="455"
          height="472"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Smooth Organic Volumetric Neon Telemetry Streams Connecting Left Hub -> Right BI */}
        <g fill="none" strokeLinecap="round">
          {streams.map((s, idx) => (
            <g key={idx}>
              {/* Soft Ambient Volumetric Neon Aura */}
              <path
                d={s.d}
                stroke="url(#smoothStreamGrad)"
                strokeWidth="12"
                opacity="0.24"
                filter="url(#beamBlur)"
              />
              {/* Fine Crisp Core Conduit */}
              <path
                d={s.d}
                stroke="url(#smoothStreamGrad)"
                strokeWidth="1.6"
              />
              {/* Subtle Animated Energy Flow */}
              <motion.path
                d={s.d}
                stroke="url(#smoothStreamGrad)"
                strokeWidth="2.2"
                strokeDasharray="16 28"
                animate={{ strokeDashoffset: [44, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: "linear", delay: s.delay * 0.35 }}
              />
              {/* Travelling Luminous Telemetry Packet */}
              <circle r="4.2" fill={s.color} filter="url(#unifiedPacketGlow)">
                <animateMotion dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite" path={s.d} />
              </circle>
            </g>
          ))}
        </g>

        {/* Subtle Breathing Glints on Left Sources, Hub & Right Output Nodes */}
        {[
          { cx: 180, cy: 118, color: "#34d399", delay: 0.0 },
          { cx: 112, cy: 154, color: "#38bdf8", delay: 0.5 },
          { cx: 302, cy: 218, color: "#bae6fd", delay: 0.2 },
          { cx: 1236, cy: 316, color: "#a78bfa", delay: 0.6 },
          { cx: 1356, cy: 252, color: "#38bdf8", delay: 1.1 },
          { cx: 1446, cy: 438, color: "#a78bfa", delay: 0.4 },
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
