"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Seamless looping 3D isometric animated Data Hub:
 * - Futuristic isometric circuit platform over transparent dark-navy theme grid
 * - Central glowing 3D database cylinder with upward light beam & rising particles
 * - 3 floating translucent glass dashboard panels (animated circular gauge, bar charts, line graphs)
 * - Luminous cyan & blue data streams pulsing continuously from panels into the core database
 * - Fixed isometric camera with subtle cursor-reactive spotlight & neon glow
 */
export default function HeroDataCoreVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const particles = [
    { cx: 282, delay: 0, dur: 2.8, r: 2.4 },
    { cx: 294, delay: 0.6, dur: 3.1, r: 1.8 },
    { cx: 306, delay: 1.1, dur: 2.6, r: 2.6 },
    { cx: 318, delay: 0.3, dur: 3.3, r: 2.0 },
    { cx: 288, delay: 1.7, dur: 2.9, r: 1.7 },
    { cx: 312, delay: 2.1, dur: 2.7, r: 2.2 },
    { cx: 300, delay: 0.9, dur: 3.4, r: 2.5 },
    { cx: 324, delay: 1.4, dur: 2.8, r: 1.8 },
  ];

  const barHeights = [22, 34, 26, 42, 31, 46];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      className="relative w-full max-w-[620px] mx-auto select-none"
    >
      {/* Bright Ambient Neon Aura Behind Visual */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 0.85 : 0.62,
          background:
            "radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.36), rgba(37, 99, 235, 0.22), rgba(139, 92, 246, 0.08), transparent 72%)",
        }}
      />

      {/* Interactive Cursor Light Follow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.20), transparent 70%)`,
        }}
      />

      <svg
        viewBox="0 0 600 440"
        className="relative w-full h-auto overflow-visible"
        role="img"
        aria-label="Animated 3D isometric glowing database core connected to analytics dashboard panels"
      >
        <defs>
          {/* Neon Glow Filters */}
          <filter id="neonGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Platform & Cylinder Gradients */}
          <linearGradient id="padTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f2756" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#091a3e" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#051029" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="padInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="cylBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.88" />
            <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#2563eb" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="cylTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.98" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="beamGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>

          {/* Translucent Glass Panel Fills */}
          <linearGradient id="glassPanelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f295c" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#061433" stopOpacity="0.58" />
          </linearGradient>
          <linearGradient id="barCyanGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#7dd3fc" />
          </linearGradient>
          <linearGradient id="areaCyanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
          </linearGradient>

          {/* Stream Paths for Glowing Data Packets */}
          <path id="streamLeftToCore" d="M 155 152 L 210 185 L 210 250 L 254 275" />
          <path id="streamTopRightToCore" d="M 445 142 L 392 174 L 392 246 L 348 272" />
          <path id="streamBotRightToCore" d="M 455 322 L 396 322 L 368 304 L 336 288" />
        </defs>

        {/* 1. Isometric Perspective Ground Grid Rings */}
        <g opacity="0.55">
          <polygon
            points="300,152 510,272 300,392 90,272"
            fill="none"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1"
          />
          <polygon
            points="300,174 472,272 300,370 128,272"
            fill="none"
            stroke="rgba(56, 189, 248, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </g>

        {/* 2. Radiating Outer Circuit Traces on Dark Navy Grid */}
        <g stroke="rgba(56, 189, 248, 0.38)" strokeWidth="1.4" fill="none" strokeLinecap="round">
          <path d="M 218 320 L 145 362 L 92 362" />
          <path d="M 238 332 L 178 366 L 145 385" />
          <path d="M 382 320 L 455 362 L 508 362" />
          <path d="M 362 332 L 422 366 L 455 385" />
          <path d="M 212 224 L 140 182 L 88 182" />
          <path d="M 388 224 L 460 182 L 512 182" />
          <circle cx="92" cy="362" r="2.5" fill="#38bdf8" />
          <circle cx="145" cy="385" r="2.5" fill="#60a5fa" />
          <circle cx="508" cy="362" r="2.5" fill="#38bdf8" />
          <circle cx="455" cy="385" r="2.5" fill="#60a5fa" />
          <circle cx="88" cy="182" r="2.5" fill="#38bdf8" />
          <circle cx="512" cy="182" r="2.5" fill="#38bdf8" />
        </g>

        {/* 3. Luminous Data Conduits From 3 Panels -> Central Database Core */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Base static glowing tracks */}
          <use href="#streamLeftToCore" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="2.5" />
          <use href="#streamTopRightToCore" stroke="rgba(96, 165, 250, 0.35)" strokeWidth="2.5" />
          <use href="#streamBotRightToCore" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="2.5" />

          {/* Animated pulsing dash currents flowing INTO core */}
          <motion.use
            href="#streamLeftToCore"
            stroke="#7dd3fc"
            strokeWidth="2.2"
            strokeDasharray="10 18"
            filter="url(#neonGlow)"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />
          <motion.use
            href="#streamTopRightToCore"
            stroke="#60a5fa"
            strokeWidth="2.2"
            strokeDasharray="10 18"
            filter="url(#neonGlow)"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: "linear" }}
          />
          <motion.use
            href="#streamBotRightToCore"
            stroke="#38bdf8"
            strokeWidth="2.2"
            strokeDasharray="10 18"
            filter="url(#neonGlow)"
            animate={{ strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.0, repeat: Infinity, ease: "linear" }}
          />

          {/* Bright travelling packet orbs along paths */}
          <circle r="4" fill="#ffffff" filter="url(#neonGlow)">
            <animateMotion dur="2.2s" repeatCount="indefinite">
              <mpath href="#streamLeftToCore" />
            </animateMotion>
          </circle>
          <circle r="4" fill="#bae6fd" filter="url(#neonGlow)">
            <animateMotion dur="2.4s" begin="0.7s" repeatCount="indefinite">
              <mpath href="#streamTopRightToCore" />
            </animateMotion>
          </circle>
          <circle r="4" fill="#ffffff" filter="url(#neonGlow)">
            <animateMotion dur="2.0s" begin="0.3s" repeatCount="indefinite">
              <mpath href="#streamBotRightToCore" />
            </animateMotion>
          </circle>
        </g>

        {/* 4. Isometric Futuristic Circuit Platform */}
        <g>
          {/* Platform Drop Shadow Glow */}
          <polygon
            points="300,204 422,274 300,344 178,274"
            fill="rgba(14, 165, 233, 0.25)"
            filter="url(#softGlow)"
          />
          {/* Platform Side Extrusion (3D Thickness) */}
          <polygon
            points="178,274 300,344 300,360 178,290"
            fill="#071636"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="1.2"
          />
          <polygon
            points="422,274 300,344 300,360 422,290"
            fill="#051029"
            stroke="rgba(59, 130, 246, 0.45)"
            strokeWidth="1.2"
          />
          {/* Platform Top Face */}
          <polygon
            points="300,204 422,274 300,344 178,274"
            fill="url(#padTopGrad)"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          {/* Inner Glowing Processor Socket */}
          <polygon
            points="300,224 388,274 300,324 212,274"
            fill="url(#padInnerGrad)"
            stroke="rgba(125, 211, 252, 0.65)"
            strokeWidth="1.2"
          />
          {/* Corner LED Nodes */}
          <circle cx="300" cy="215" r="3" fill="#7dd3fc" filter="url(#neonGlow)" />
          <circle cx="300" cy="333" r="3" fill="#38bdf8" filter="url(#neonGlow)" />
          <circle cx="195" cy="274" r="3" fill="#38bdf8" filter="url(#neonGlow)" />
          <circle cx="405" cy="274" r="3" fill="#7dd3fc" filter="url(#neonGlow)" />

          {/* Platform Circuit Pins Along Edges */}
          {[-2, -1, 0, 1, 2].map((offset) => (
            <g key={offset} stroke="#7dd3fc" strokeWidth="1.4" opacity="0.8">
              <line x1={238 + offset * 12} y1={314 + offset * 7} x2={232 + offset * 12} y2={323 + offset * 7} />
              <line x1={362 + offset * 12} y1={314 - offset * 7} x2={368 + offset * 12} y2={323 - offset * 7} />
            </g>
          ))}
        </g>

        {/* 5. Central Glowing 3D Database Cylinder Stack */}
        <g>
          {/* Base Cyan Glow Ring under Cylinder */}
          <ellipse
            cx="300"
            cy="274"
            rx="62"
            ry="32"
            fill="rgba(56, 189, 248, 0.35)"
            filter="url(#softGlow)"
          />

          {/* Volumetric Rising Light Beam */}
          <path d="M 250 156 L 238 40 L 362 40 L 350 156 Z" fill="url(#beamGrad)" />

          {/* 4 Stacked Glowing Discs (bottom to top) */}
          {[250, 224, 198, 172].map((topY, idx) => {
            const h = 21;
            const rx = 50;
            const ry = 22;
            const botY = topY + h;
            return (
              <g key={topY}>
                {/* Cylinder Wall */}
                <path
                  d={`M ${300 - rx} ${topY} L ${300 - rx} ${botY} A ${rx} ${ry} 0 0 0 ${300 + rx} ${botY} L ${300 + rx} ${topY} Z`}
                  fill="url(#cylBodyGrad)"
                  stroke="rgba(186, 230, 253, 0.72)"
                  strokeWidth="1.2"
                />
                {/* Bottom Rim Glow */}
                <path
                  d={`M ${300 - rx} ${botY} A ${rx} ${ry} 0 0 0 ${300 + rx} ${botY}`}
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth="1.6"
                  filter="url(#neonGlow)"
                />
                {/* Top Disc Surface */}
                <ellipse
                  cx="300"
                  cy={topY}
                  rx={rx}
                  ry={ry}
                  fill="url(#cylTopGrad)"
                  stroke="#e0f2fe"
                  strokeWidth={idx === 3 ? "1.8" : "1.1"}
                />
                {/* Blinking Status LEDs on Cylinder Front */}
                <motion.circle
                  cx={332}
                  cy={topY + 13}
                  r="2.2"
                  fill="#ffffff"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: idx * 0.25 }}
                />
              </g>
            );
          })}

          {/* Top Core Pulse Ring */}
          <motion.ellipse
            cx="300"
            cy="172"
            rx="44"
            ry="18"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.5"
            animate={{ opacity: [0.4, 0.95, 0.4], scale: [0.96, 1.03, 0.96] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "300px 172px" }}
          />
        </g>

        {/* 6. Rising Luminous Data Particles From Cylinder */}
        <g>
          {particles.map((p, i) => (
            <motion.g
              key={i}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: [-4, -92], opacity: [0, 1, 0] }}
              transition={{
                duration: p.dur,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeOut",
              }}
            >
              <line
                x1={p.cx}
                y1={162}
                x2={p.cx}
                y2={174}
                stroke="#38bdf8"
                strokeWidth="1.2"
                opacity="0.65"
              />
              <circle cx={p.cx} cy={160} r={p.r} fill="#e0f2fe" filter="url(#neonGlow)" />
            </motion.g>
          ))}
        </g>

        {/* 7. Floating Translucent Isometric Glass Dashboard Panel 1 (Top Left: Circular Gauge + Line Graph) */}
        <motion.g
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <g transform="translate(26, 48) skewY(14)">
            {/* Glass Card Body */}
            <rect
              x="0"
              y="0"
              width="148"
              height="98"
              rx="10"
              fill="url(#glassPanelGrad)"
              stroke="rgba(56, 189, 248, 0.65)"
              strokeWidth="1.3"
            />
            {/* Top Bar */}
            <rect x="10" y="10" width="52" height="6" rx="3" fill="rgba(125, 211, 252, 0.65)" />
            <circle cx="134" cy="13" r="3" fill="#38bdf8" filter="url(#neonGlow)" />

            {/* Softly Animating Circular Gauge */}
            <circle cx="36" cy="56" r="19" fill="none" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="5" />
            <motion.circle
              cx="36"
              cy="56"
              r="19"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="119"
              animate={{ strokeDashoffset: [36, 18, 36] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              filter="url(#neonGlow)"
              transform="rotate(-90 36 56)"
            />
            <circle cx="36" cy="56" r="6" fill="rgba(125, 211, 252, 0.35)" />

            {/* Softly Animating Line Graph */}
            <path d="M 68 78 L 84 64 L 100 69 L 118 46 L 136 38 L 136 82 L 68 82 Z" fill="url(#areaCyanGrad)" />
            <motion.path
              d="M 68 78 L 84 64 L 100 69 L 118 46 L 136 38"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#neonGlow)"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="136"
              cy="38"
              r="3.2"
              fill="#ffffff"
              animate={{ scale: [0.9, 1.35, 0.9] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ transformOrigin: "136px 38px" }}
            />
          </g>
        </motion.g>

        {/* 8. Floating Translucent Isometric Glass Dashboard Panel 2 (Top Right: Animated Bar Chart) */}
        <motion.g
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <g transform="translate(420, 42) skewY(-14)">
            <rect
              x="0"
              y="0"
              width="152"
              height="102"
              rx="10"
              fill="url(#glassPanelGrad)"
              stroke="rgba(96, 165, 250, 0.68)"
              strokeWidth="1.3"
            />
            {/* Top Header */}
            <rect x="12" y="11" width="60" height="6" rx="3" fill="rgba(147, 197, 253, 0.68)" />
            <circle cx="137" cy="14" r="3" fill="#60a5fa" filter="url(#neonGlow)" />

            {/* Softly Animating Bar Chart */}
            <line x1="14" y1="84" x2="138" y2="84" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="1" />
            {barHeights.map((h, i) => (
              <motion.rect
                key={i}
                x={18 + i * 20}
                width="12"
                rx="3"
                fill="url(#barCyanGrad)"
                animate={{
                  y: [82 - h, 82 - Math.min(54, h + 9), 82 - h],
                  height: [h, Math.min(54, h + 9), h],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: i * 0.22,
                  ease: "easeInOut",
                }}
              />
            ))}
          </g>
        </motion.g>

        {/* 9. Floating Translucent Isometric Glass Dashboard Panel 3 (Bottom Right: Live Trend Wave & Gauges) */}
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        >
          <g transform="translate(414, 246) skewY(-12)">
            <rect
              x="0"
              y="0"
              width="158"
              height="100"
              rx="10"
              fill="url(#glassPanelGrad)"
              stroke="rgba(56, 189, 248, 0.68)"
              strokeWidth="1.3"
            />
            <rect x="12" y="11" width="66" height="6" rx="3" fill="rgba(125, 211, 252, 0.68)" />
            <circle cx="143" cy="14" r="3" fill="#34d399" filter="url(#neonGlow)" />

            {/* Dual Animated Trend Lines */}
            <motion.path
              d="M 14 58 Q 40 34, 68 48 T 118 36 T 144 26"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.4"
              strokeLinecap="round"
              filter="url(#neonGlow)"
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            />
            <motion.path
              d="M 14 66 Q 46 58, 72 62 T 120 48 T 144 44"
              fill="none"
              stroke="#818cf8"
              strokeWidth="1.8"
              strokeLinecap="round"
              animate={{ opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 2.9, repeat: Infinity, delay: 0.3 }}
            />

            {/* Two Softly Pulsing Progress Bars */}
            <rect x="14" y="76" width="130" height="5" rx="2.5" fill="rgba(148, 163, 184, 0.2)" />
            <motion.rect
              x="14"
              y="76"
              height="5"
              rx="2.5"
              fill="#38bdf8"
              animate={{ width: [78, 112, 78] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            />

            <rect x="14" y="86" width="130" height="5" rx="2.5" fill="rgba(148, 163, 184, 0.2)" />
            <motion.rect
              x="14"
              y="86"
              height="5"
              rx="2.5"
              fill="#60a5fa"
              animate={{ width: [98, 66, 98] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
