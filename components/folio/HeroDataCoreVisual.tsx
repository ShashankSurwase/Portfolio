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

      {/* Subtle Neon Node Pulses Aligned to Left Hub */}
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

      {/* Subtle Neon Node Pulses Aligned to BI Charts & Smartphone */}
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

export default function HeroDataCoreVisual() {
  return <HeroRightCluster />;
}
