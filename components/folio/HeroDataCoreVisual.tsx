"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Large, seamlessly blended 3D Data Engineering Architecture Hero Visual:
 * - Renders the clean, watermark-free, black-floor-calibrated `hero-architecture.webp` (1548x860)
 *   with `mix-blend-screen` so the deep #020617 midnight-navy theme & grid shine right through.
 * - Adds precision-aligned 1548x860 animated neon telemetry packets, rotating ETL orb ring,
 *   rising warehouse particles, and interactive cursor lighting + subtle 3D tilt.
 */
export default function HeroDataCoreVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 52, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (px - 0.5) * 6, y: (py - 0.5) * 6 });
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setSpotlight((s) => ({ ...s, active: false }));
  };

  // Coordinates calibrated directly to hero-architecture.webp (1548 x 860)
  const inputStreams = [
    { path: "M 212 244 C 335 244, 340 420, 442 436", dur: 2.3, delay: 0.0 },
    { path: "M 214 380 C 318 380, 355 426, 442 440", dur: 2.5, delay: 0.5 },
    { path: "M 214 478 C 318 478, 360 448, 442 444", dur: 2.1, delay: 0.9 },
    { path: "M 214 576 C 325 576, 355 466, 442 448", dur: 2.6, delay: 0.3 },
    { path: "M 214 684 C 338 684, 348 474, 442 452", dur: 2.4, delay: 0.7 },
  ];

  const outputStreams = [
    { path: "M 538 444 L 664 444", dur: 1.3, delay: 0.0, color: "#00F0FF" },
    { path: "M 1004 434 C 1105 422, 1085 262, 1222 256", dur: 2.2, delay: 0.2, color: "#00F0FF" },
    { path: "M 1004 442 L 1226 442", dur: 1.9, delay: 0.6, color: "#60a5fa" },
    { path: "M 1004 452 C 1105 464, 1085 620, 1222 624", dur: 2.4, delay: 0.4, color: "#a78bfa" },
    { path: "M 910 554 C 958 584, 1030 606, 1008 648 C 986 688, 920 710, 996 742", dur: 2.7, delay: 0.8, color: "#00F0FF" },
  ];

  const risingParticles = [
    { cx: 804, cy: 382, delay: 0.0, dur: 2.6 },
    { cx: 822, cy: 374, delay: 0.7, dur: 2.9 },
    { cx: 838, cy: 380, delay: 1.3, dur: 2.5 },
    { cx: 814, cy: 390, delay: 1.8, dur: 3.1 },
    { cx: 830, cy: 386, delay: 0.4, dur: 2.8 },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full mx-auto select-none"
    >
      {/* Atmospheric Electric-Blue & Cyan Backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 0.85 : 0.62,
          background:
            "radial-gradient(circle at 52% 50%, rgba(0, 240, 255, 0.22), rgba(0, 102, 255, 0.20), rgba(139, 92, 246, 0.12), transparent 74%)",
        }}
      />

      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 240, 255, 0.16), transparent 70%)`,
        }}
      />

      {/* 3D Tilt Wrapper */}
      <div
        className="relative w-full aspect-[1548/860] transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1200px) rotateY(${tilt.x * 0.45}deg) rotateX(${-tilt.y * 0.45}deg)`,
        }}
      >
        {/* Seamless Blended 3D Data Architecture Artwork */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE}/hero-architecture.webp`}
          alt="3D isometric data engineering architecture: 5 data sources streaming through ETL orchestration into a central data warehouse cube powering live analytics dashboards and mobile apps"
          width={1548}
          height={860}
          className="w-full h-full object-contain mix-blend-screen pointer-events-none"
          style={{
            maskImage: "radial-gradient(ellipse 92% 88% at 50% 50%, #000 72%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 92% 88% at 50% 50%, #000 72%, transparent 100%)",
          }}
        />

        {/* Precision-Locked Animated Telemetry Overlay (1548 x 860 coordinates) */}
        <svg
          viewBox="0 0 1548 860"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="archGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Animated Input Light Packets (5 Sources -> ETL Orb) */}
          {inputStreams.map((s, idx) => (
            <circle key={`in-${idx}`} r="4.5" fill="#e0f2fe" filter="url(#archGlow)">
              <animateMotion dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite" path={s.path} />
            </circle>
          ))}

          {/* Rotating Orbital Ring Around ETL Orb (cx=490, cy=444) */}
          <g transform="translate(490, 444)">
            <motion.circle
              cx="0"
              cy="0"
              r="60"
              fill="none"
              stroke="#00F0FF"
              strokeOpacity="0.65"
              strokeWidth="1.8"
              strokeDasharray="12 16"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              cx="0"
              cy="0"
              r="46"
              fill="rgba(0, 240, 255, 0.14)"
              animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>

          {/* Rising Luminous Particles Inside Central Warehouse Cube */}
          {risingParticles.map((p, idx) => (
            <motion.circle
              key={`rise-${idx}`}
              cx={p.cx}
              cy={p.cy}
              r="3.2"
              fill="#7dd3fc"
              filter="url(#archGlow)"
              animate={{ y: [0, -76], opacity: [0, 0.95, 0] }}
              transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeOut" }}
            />
          ))}

          {/* Animated Output Packets (ETL -> Cube -> 3 Dashboards & Mobile User) */}
          {outputStreams.map((s, idx) => (
            <circle key={`out-${idx}`} r="4.8" fill={s.color} filter="url(#archGlow)">
              <animateMotion dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite" path={s.path} />
            </circle>
          ))}

          {/* Subtle Breathing Glints on 3 Dashboard Status Nodes */}
          {[
            { cx: 1222, cy: 256, color: "#00F0FF", delay: 0 },
            { cx: 1226, cy: 442, color: "#60a5fa", delay: 0.5 },
            { cx: 1222, cy: 624, color: "#a78bfa", delay: 1.0 },
          ].map((node, i) => (
            <motion.circle
              key={`node-${i}`}
              cx={node.cx}
              cy={node.cy}
              r="6"
              fill={node.color}
              filter="url(#archGlow)"
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.35, 0.85] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: node.delay }}
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
