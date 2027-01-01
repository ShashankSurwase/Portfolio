"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Left Flanking Cluster: Data Sources (spreadsheet, cloud API, databases, chips)
 * streaming into the central glowing database hub on concentric rings.
 */
export function HeroLeftCluster() {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full aspect-[483/544] select-none pointer-events-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-left-cluster.webp`}
        alt="3D isometric data sources including spreadsheet, cloud, databases, and chips streaming into a central hub"
        width={483}
        height={544}
        className="w-full h-full object-contain"
      />

      <svg viewBox="0 0 483 544" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <filter id="leftNodeGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[
          { cx: 170, cy: 255, color: "#38bdf8", delay: 0.0 },
          { cx: 112, cy: 332, color: "#22d3ee", delay: 0.6 },
          { cx: 294, cy: 224, color: "#a78bfa", delay: 1.1 },
          { cx: 226, cy: 318, color: "#38bdf8", delay: 0.4 },
        ].map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="3.8"
            fill={n.color}
            filter="url(#leftNodeGlow)"
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.8, 1.35, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: n.delay }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Right Flanking Cluster: Glowing blue-violet data lines flowing into
 * floating dark-glass BI dashboard charts and a mobile analytics smartphone.
 */
export function HeroRightCluster() {
  return (
    <motion.div
      animate={{ y: [0, 5, 0] }}
      transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      className="relative w-full aspect-[484/544] select-none pointer-events-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/hero-right-cluster.webp`}
        alt="3D isometric BI dashboard charts, donut KPIs, and mobile analytics smartphone"
        width={484}
        height={544}
        className="w-full h-full object-contain"
      />

      <svg viewBox="0 0 484 544" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <filter id="rightNodeGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[
          { cx: 236, cy: 158, color: "#7dd3fc", delay: 0.2 },
          { cx: 280, cy: 204, color: "#38bdf8", delay: 0.8 },
          { cx: 364, cy: 248, color: "#a78bfa", delay: 1.3 },
          { cx: 344, cy: 332, color: "#38bdf8", delay: 0.5 },
        ].map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r="3.8"
            fill={n.color}
            filter="url(#rightNodeGlow)"
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.8, 1.35, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Full-width unified Hero Architectural Backdrop:
 * - Scales Left (Data Extraction Hub) and Right (BI & Mobile Analytics) large on screen flanks.
 * - Bridges both sides with luminous animated bezier data conduits flowing left-to-right
 *   smoothly behind the centered Hero content (with subtle center dimming for crisp text legibility).
 */
export function HeroConnectedBackdrop() {
  const bridgePaths = [
    { d: "M 320 290 C 520 350, 920 350, 1120 280", dur: 3.4, delay: 0.0, color: "#38bdf8" },
    { d: "M 310 315 C 530 390, 910 390, 1130 310", dur: 3.9, delay: 0.8, color: "#2563eb" },
    { d: "M 300 340 C 540 430, 900 430, 1140 340", dur: 3.6, delay: 1.6, color: "#8b5cf6" },
    { d: "M 290 265 C 510 310, 930 310, 1150 250", dur: 4.2, delay: 0.4, color: "#06b6d4" },
  ];

  return (
    <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="relative w-full h-full max-w-[1560px] mx-auto">
        {/* Continuous Left-to-Right Data Stream Bridge SVG Connecting Left Hub -> Right Dashboards */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bridgeLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="18%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="36%" stopColor="#0ea5e9" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#2563eb" stopOpacity="0.14" />
              <stop offset="64%" stopColor="#6366f1" stopOpacity="0.22" />
              <stop offset="82%" stopColor="#8b5cf6" stopOpacity="0.65" />
            </linearGradient>
            <filter id="bridgePacketGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {bridgePaths.map((p, idx) => (
            <g key={idx}>
              <path
                d={p.d}
                fill="none"
                stroke="url(#bridgeLineGrad)"
                strokeWidth="1.6"
              />
              <motion.path
                d={p.d}
                fill="none"
                stroke="url(#bridgeLineGrad)"
                strokeWidth="2.2"
                strokeDasharray="12 22"
                animate={{ strokeDashoffset: [34, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay: p.delay * 0.4 }}
              />
              <circle r="3.6" fill={p.color} opacity="0.85" filter="url(#bridgePacketGlow)">
                <animateMotion dur={`${p.dur}s`} begin={`${p.delay}s`} repeatCount="indefinite" path={p.d} />
              </circle>
            </g>
          ))}
        </svg>

        {/* Left Data Extraction Cluster (Large, Anchored Left) */}
        <div className="absolute left-0 xl:left-2 top-1/2 -translate-y-1/2 w-[33%] xl:w-[34%] max-w-[490px]">
          <HeroLeftCluster />
        </div>

        {/* Right BI & Mobile Output Cluster (Large, Anchored Right) */}
        <div className="absolute right-0 xl:right-2 top-1/2 -translate-y-1/2 w-[33%] xl:w-[34%] max-w-[490px]">
          <HeroRightCluster />
        </div>
      </div>
    </div>
  );
}

export default function HeroDataCoreVisual() {
  return <HeroConnectedBackdrop />;
}
