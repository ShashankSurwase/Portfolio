"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * High-contrast 3D isometric Data Engineering Architecture illustration:
 * - Left: 5 stacked data source icons (Database, Cloud, Spreadsheet/Table, Folder, API) on glowing dark-blue pads
 *   streaming luminous bezier data lines into a swirling glowing ETL/orchestration orb.
 * - Center: Translucent glowing glass cube housing modular server blocks & a luminous blue database cylinder
 *   resting on an illuminated circuit platform.
 * - Right: 4 branching glowing output streams to 3 floating dark-glass analytics screens (line chart, bar graphs,
 *   donut KPIs) + a stylized 3D glowing figure holding & using a smartphone with live cyan charts.
 */
export default function HeroDataCoreVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 52, y: 48, active: false });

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

  const sources = [
    { id: "db", label: "DB", x: 66, y: 66, path: "M 92 66 C 138 66, 152 152, 178 202", dur: 2.3, delay: 0.0 },
    { id: "cloud", label: "CLOUD", x: 48, y: 142, path: "M 74 142 C 122 142, 144 176, 174 209", dur: 2.5, delay: 0.4 },
    { id: "sheet", label: "TABLE", x: 40, y: 220, path: "M 66 220 C 110 220, 140 220, 172 220", dur: 2.1, delay: 0.8 },
    { id: "folder", label: "FILES", x: 48, y: 298, path: "M 74 298 C 122 298, 144 264, 174 231", dur: 2.6, delay: 0.2 },
    { id: "api", label: "API", x: 66, y: 374, path: "M 92 374 C 138 374, 152 288, 178 238", dur: 2.4, delay: 0.6 },
  ];

  const cubeParticles = [
    { cx: 320, delay: 0, dur: 2.6 },
    { cx: 332, delay: 0.7, dur: 2.9 },
    { cx: 344, delay: 1.3, dur: 2.4 },
    { cx: 326, delay: 1.8, dur: 3.1 },
    { cx: 338, delay: 0.4, dur: 2.7 },
  ];

  const barHeights = [18, 30, 22, 38, 28, 42];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      className="relative w-full max-w-[680px] mx-auto select-none"
    >
      {/* Atmospheric Deep Midnight-Navy & Neon Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 0.9 : 0.68,
          background:
            "radial-gradient(circle at 48% 50%, rgba(0, 240, 255, 0.24), rgba(0, 102, 255, 0.22), rgba(139, 92, 246, 0.14), transparent 72%)",
        }}
      />

      {/* Interactive Cursor Rim Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 240, 255, 0.18), transparent 70%)`,
        }}
      />

      <svg
        viewBox="0 0 680 440"
        className="relative w-full h-auto overflow-visible"
        role="img"
        aria-label="3D isometric data engineering architecture connecting 5 data sources through ETL orchestration and a glass warehouse cube to analytics dashboards and mobile app"
      >
        <defs>
          {/* Neon Glow Filters */}
          <filter id="cyanNeon" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softAura" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <linearGradient id="sourcePadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0b2252" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#040d24" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id="etlOrbCore" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="30%" stopColor="#00F0FF" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#0066FF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
          </radialGradient>

          <linearGradient id="platformSurface" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0c2352" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#061433" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#03091a" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="cubeGlassLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0066FF" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="cubeGlassRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0066FF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.09" />
          </linearGradient>
          <linearGradient id="cubeGlassTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.10" />
          </linearGradient>

          <linearGradient id="innerCylGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066FF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#00F0FF" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="darkGlassScreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#091a40" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#030b1f" stopOpacity="0.76" />
          </linearGradient>

          <linearGradient id="barNeonGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="70%" stopColor="#00F0FF" />
            <stop offset="100%" stopColor="#a5f3fc" />
          </linearGradient>

          <linearGradient id="figureGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#0066FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
          </linearGradient>

          {/* Right Output Branch Paths */}
          <path id="outLineChart" d="M 392 184 C 430 165, 444 98, 480 86" />
          <path id="outBarChart" d="M 402 204 C 446 196, 470 184, 514 176" />
          <path id="outDonutKpi" d="M 398 232 C 438 248, 448 278, 482 288" />
          <path id="outMobileUser" d="M 386 254 C 434 298, 466 356, 540 356" />
          <path id="orbToCube" d="M 214 220 L 266 220" />
        </defs>

        {/* Subtle Perspective Circuit Grid Floor */}
        <g opacity="0.35">
          <polygon
            points="330,150 515,248 330,348 145,248"
            fill="none"
            stroke="rgba(0, 240, 255, 0.25)"
            strokeWidth="1"
          />
          <polygon
            points="330,174 476,248 330,324 184,248"
            fill="none"
            stroke="rgba(139, 92, 246, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
        </g>

        {/* ════════════════════════════════════════════════════════════════
            STAGE 1 (LEFT): 5 Stacked Data Sources -> Luminous Bezier Streams
           ════════════════════════════════════════════════════════════════ */}
        <g>
          {sources.map((src, idx) => (
            <g key={src.id}>
              {/* Bezier Stream Base + Pulsing Current */}
              <path d={src.path} fill="none" stroke="rgba(0, 102, 255, 0.35)" strokeWidth="2" />
              <motion.path
                d={src.path}
                fill="none"
                stroke={idx % 2 === 0 ? "#00F0FF" : "#8B5CF6"}
                strokeWidth="1.8"
                strokeDasharray="7 14"
                filter="url(#cyanNeon)"
                animate={{ strokeDashoffset: [21, 0] }}
                transition={{ duration: 1.15, repeat: Infinity, ease: "linear", delay: src.delay * 0.4 }}
              />
              {/* Travelling Glowing Packet Orb */}
              <circle r="3" fill="#ffffff" filter="url(#cyanNeon)">
                <animateMotion dur={`${src.dur}s`} begin={`${src.delay}s`} repeatCount="indefinite" path={src.path} />
              </circle>

              {/* Glowing Isometric Dark-Blue Pad */}
              <g transform={`translate(${src.x}, ${src.y})`}>
                <polygon
                  points="0,-16 26,-2 0,12 -26,-2"
                  fill="url(#sourcePadGrad)"
                  stroke={idx % 2 === 0 ? "#00F0FF" : "#0066FF"}
                  strokeWidth="1.3"
                />
                <polygon
                  points="-26,-2 0,12 0,18 -26,4"
                  fill="#040e28"
                  stroke="rgba(0, 240, 255, 0.35)"
                  strokeWidth="0.9"
                />
                <polygon
                  points="26,-2 0,12 0,18 26,4"
                  fill="#02081a"
                  stroke="rgba(0, 102, 255, 0.35)"
                  strokeWidth="0.9"
                />

                {/* Icon Floating Gently Above Pad */}
                <motion.g
                  animate={{ y: [0, -2.5, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, delay: idx * 0.3, ease: "easeInOut" }}
                >
                  {src.id === "db" && (
                    <g transform="translate(0, -14)">
                      <path d="M -9 -5 L -9 5 A 9 4 0 0 0 9 5 L 9 -5 Z" fill="#0066FF" fillOpacity="0.4" stroke="#00F0FF" strokeWidth="1.3" />
                      <ellipse cx="0" cy="-5" rx="9" ry="4" fill="#00F0FF" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1.3" />
                      <path d="M -9 0 A 9 4 0 0 0 9 0" fill="none" stroke="#00F0FF" strokeWidth="1.1" />
                    </g>
                  )}
                  {src.id === "cloud" && (
                    <g transform="translate(0, -13)">
                      <path
                        d="M -10 3 A 5 5 0 0 1 -6 -6 A 6.5 6.5 0 0 1 6 -5 A 4.5 4.5 0 0 1 10 3 Z"
                        fill="#0066FF"
                        fillOpacity="0.35"
                        stroke="#00F0FF"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </g>
                  )}
                  {src.id === "sheet" && (
                    <g transform="translate(-10, -21)">
                      <rect x="0" y="0" width="20" height="15" rx="2.5" fill="#0066FF" fillOpacity="0.32" stroke="#00F0FF" strokeWidth="1.3" />
                      <line x1="0" y1="5" x2="20" y2="5" stroke="#00F0FF" strokeWidth="1" />
                      <line x1="7" y1="5" x2="7" y2="15" stroke="#00F0FF" strokeWidth="1" />
                      <line x1="14" y1="5" x2="14" y2="15" stroke="#00F0FF" strokeWidth="1" />
                    </g>
                  )}
                  {src.id === "folder" && (
                    <g transform="translate(-10, -20)">
                      <path
                        d="M 0 3 L 0 14 L 20 14 L 20 4 L 10 4 L 8 1 L 2 1 Z"
                        fill="#8B5CF6"
                        fillOpacity="0.32"
                        stroke="#a78bfa"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </g>
                  )}
                  {src.id === "api" && (
                    <g transform="translate(0, -13)">
                      <rect x="-12" y="-8" width="24" height="15" rx="4" fill="#0066FF" fillOpacity="0.32" stroke="#00F0FF" strokeWidth="1.3" />
                      <path d="M -6 -3 L -9 0 L -6 3 M 6 -3 L 9 0 L 6 3 M 2 -4 L -2 4" fill="none" stroke="#e0f2fe" strokeWidth="1.3" strokeLinecap="round" />
                    </g>
                  )}
                </motion.g>
              </g>
            </g>
          ))}
        </g>

        {/* ════════════════════════════════════════════════════════════════
            STAGE 2: Central Swirling Glowing ETL / Orchestration Orb
           ════════════════════════════════════════════════════════════════ */}
        <g transform="translate(192, 220)">
          <circle cx="0" cy="0" r="32" fill="rgba(0, 240, 255, 0.18)" filter="url(#softAura)" />

          {/* Rotating Outer Swirling Orbital Rings */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx="28"
              ry="12"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="1.6"
              strokeDasharray="18 10"
              filter="url(#cyanNeon)"
            />
          </motion.g>
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx="26"
              ry="11"
              transform="rotate(60)"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="1.5"
              strokeDasharray="14 10"
              filter="url(#cyanNeon)"
            />
          </motion.g>
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 13, repeat: Infinity, ease: "linear" }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx="25"
              ry="11"
              transform="rotate(-55)"
              fill="none"
              stroke="#0066FF"
              strokeWidth="1.5"
              strokeDasharray="12 10"
            />
          </motion.g>

          {/* Swirling Glowing Orb Core */}
          <motion.circle
            cx="0"
            cy="0"
            r="14"
            fill="url(#etlOrbCore)"
            filter="url(#cyanNeon)"
            animate={{ scale: [0.95, 1.07, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>

        {/* ETL Orb -> Center Glass Warehouse Cube Conduit */}
        <g fill="none">
          <use href="#orbToCube" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="3.5" />
          <motion.use
            href="#orbToCube"
            stroke="#00F0FF"
            strokeWidth="2.5"
            strokeDasharray="8 10"
            filter="url(#cyanNeon)"
            animate={{ strokeDashoffset: [18, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
          />
          <circle r="3.8" fill="#ffffff" filter="url(#cyanNeon)">
            <animateMotion dur="1.1s" repeatCount="indefinite">
              <mpath href="#orbToCube" />
            </animateMotion>
          </circle>
        </g>

        {/* ════════════════════════════════════════════════════════════════
            STAGE 3 (CENTER): Illuminated Circuit Platform + Translucent
            Glass Cube Housing Modular Server Blocks & Database Cylinder
           ════════════════════════════════════════════════════════════════ */}
        <g>
          {/* Illuminated Isometric Circuit Platform */}
          <polygon
            points="330,224 434,280 330,336 226,280"
            fill="rgba(0, 102, 255, 0.25)"
            filter="url(#softAura)"
          />
          {/* Platform 3D Extruded Sides */}
          <polygon
            points="226,280 330,336 330,350 226,294"
            fill="#061433"
            stroke="rgba(0, 240, 255, 0.5)"
            strokeWidth="1.2"
          />
          <polygon
            points="434,280 330,336 330,350 434,294"
            fill="#030b1f"
            stroke="rgba(0, 102, 255, 0.5)"
            strokeWidth="1.2"
          />
          {/* Platform Top Face */}
          <polygon
            points="330,224 434,280 330,336 226,280"
            fill="url(#platformSurface)"
            stroke="#00F0FF"
            strokeWidth="1.5"
          />
          {/* Inner Illuminated Socket */}
          <polygon
            points="330,238 406,279 330,320 254,279"
            fill="rgba(0, 240, 255, 0.1)"
            stroke="rgba(0, 240, 255, 0.65)"
            strokeWidth="1.1"
          />

          {/* Glass Cube Back Edges (Depth Wireframe) */}
          <g stroke="rgba(139, 92, 246, 0.45)" strokeWidth="1" strokeDasharray="3 3" fill="none">
            <line x1="330" y1="118" x2="330" y2="210" />
            <line x1="274" y1="242" x2="330" y2="210" />
            <line x1="386" y1="242" x2="330" y2="210" />
          </g>

          {/* INTERIOR 1: Modular Server Blocks (Left-Rear inside Cube) */}
          <g transform="translate(292, 200)">
            {[0, 16, 32].map((dy, i) => (
              <g key={dy} transform={`translate(0, ${dy})`}>
                <polygon
                  points="0,-8 18,1 0,10 -18,1"
                  fill="#0b2863"
                  stroke="#00F0FF"
                  strokeWidth="1"
                />
                <polygon points="-18,1 0,10 0,20 -18,11" fill="#061942" stroke="#0066FF" strokeWidth="0.9" />
                <polygon points="18,1 0,10 0,20 18,11" fill="#04102b" stroke="#0066FF" strokeWidth="0.9" />
                <motion.circle
                  cx="-10"
                  cy="10"
                  r="1.6"
                  fill="#00F0FF"
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                />
              </g>
            ))}
          </g>

          {/* INTERIOR 2: Luminous Blue Database Cylinder (Center-Front inside Cube) */}
          <g transform="translate(342, 210)">
            <ellipse cx="0" cy="46" rx="28" ry="13" fill="rgba(0, 240, 255, 0.35)" filter="url(#softAura)" />
            {[32, 16, 0].map((yPos, idx) => (
              <g key={yPos} transform={`translate(0, ${yPos})`}>
                <path
                  d="M -24 0 L -24 13 A 24 10 0 0 0 24 13 L 24 0 Z"
                  fill="url(#innerCylGrad)"
                  stroke="#7dd3fc"
                  strokeWidth="1"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="24"
                  ry="10"
                  fill="#7dd3fc"
                  fillOpacity="0.9"
                  stroke="#e0f2fe"
                  strokeWidth={idx === 2 ? "1.3" : "0.9"}
                />
              </g>
            ))}
            {/* Rising Luminous Particles Inside Cube */}
            {cubeParticles.map((p, idx) => (
              <motion.circle
                key={idx}
                cx={p.cx - 342}
                cy={-4}
                r="1.8"
                fill="#00F0FF"
                filter="url(#cyanNeon)"
                animate={{ y: [0, -48], opacity: [0, 1, 0] }}
                transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeOut" }}
              />
            ))}
          </g>

          {/* Translucent Outer Glass Cube Faces + Crisp Rim Lighting */}
          {/* Left Front Glass Face */}
          <polygon
            points="270,152 330,185 330,275 270,242"
            fill="url(#cubeGlassLeft)"
            stroke="#00F0FF"
            strokeWidth="1.5"
          />
          {/* Right Front Glass Face */}
          <polygon
            points="390,152 330,185 330,275 390,242"
            fill="url(#cubeGlassRight)"
            stroke="#0066FF"
            strokeWidth="1.5"
          />
          {/* Top Glass Face */}
          <polygon
            points="330,118 390,152 330,185 270,152"
            fill="url(#cubeGlassTop)"
            stroke="#00F0FF"
            strokeWidth="1.6"
          />
          {/* Subtle Diagonal Glass Highlight Sheen */}
          <line x1="278" y1="158" x2="318" y2="180" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="330" y1="185" x2="330" y2="275" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.4" />
        </g>

        {/* ════════════════════════════════════════════════════════════════
            STAGE 4 (RIGHT): 4 Branching Streams -> 3 Dashboards + Person w/ Phone
           ════════════════════════════════════════════════════════════════ */}
        <g fill="none">
          {[
            { id: "outLineChart", color: "#00F0FF", dur: 2.1, delay: 0.1 },
            { id: "outBarChart", color: "#0066FF", dur: 2.3, delay: 0.5 },
            { id: "outDonutKpi", color: "#8B5CF6", dur: 2.2, delay: 0.3 },
            { id: "outMobileUser", color: "#00F0FF", dur: 2.5, delay: 0.7 },
          ].map((b) => (
            <g key={b.id}>
              <use href={`#${b.id}`} stroke="rgba(0, 102, 255, 0.38)" strokeWidth="2.4" />
              <motion.use
                href={`#${b.id}`}
                stroke={b.color}
                strokeWidth="2"
                strokeDasharray="8 14"
                filter="url(#cyanNeon)"
                animate={{ strokeDashoffset: [22, 0] }}
                transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
              />
              <circle r="3.3" fill="#ffffff" filter="url(#cyanNeon)">
                <animateMotion dur={`${b.dur}s`} begin={`${b.delay}s`} repeatCount="indefinite">
                  <mpath href={`#${b.id}`} />
                </animateMotion>
              </circle>
            </g>
          ))}
        </g>

        {/* SCREEN 1 (Top Right): Dark-Glass Screen with Live Line Chart */}
        <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}>
          <g transform="translate(474, 24) skewY(-8)">
            <rect
              x="0"
              y="0"
              width="142"
              height="84"
              rx="10"
              fill="url(#darkGlassScreen)"
              stroke="#00F0FF"
              strokeWidth="1.3"
            />
            <rect x="10" y="10" width="46" height="5" rx="2.5" fill="rgba(0, 240, 255, 0.65)" />
            <circle cx="128" cy="12" r="2.8" fill="#00F0FF" filter="url(#cyanNeon)" />

            <path
              d="M 12 64 L 34 50 L 58 55 L 82 36 L 106 42 L 130 24 L 130 70 L 12 70 Z"
              fill="rgba(0, 240, 255, 0.16)"
            />
            <motion.path
              d="M 12 64 L 34 50 L 58 55 L 82 36 L 106 42 L 130 24"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#cyanNeon)"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.circle
              cx="130"
              cy="24"
              r="3"
              fill="#ffffff"
              animate={{ scale: [0.9, 1.4, 0.9] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ transformOrigin: "130px 24px" }}
            />
          </g>
        </motion.g>

        {/* SCREEN 2 (Mid-Upper Right): Dark-Glass Screen with Live Bar Graphs */}
        <motion.g animate={{ y: [0, 4, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
          <g transform="translate(514, 132) skewY(-6)">
            <rect
              x="0"
              y="0"
              width="146"
              height="86"
              rx="10"
              fill="url(#darkGlassScreen)"
              stroke="#0066FF"
              strokeWidth="1.3"
            />
            <rect x="10" y="10" width="52" height="5" rx="2.5" fill="rgba(96, 165, 250, 0.7)" />
            <circle cx="132" cy="12" r="2.8" fill="#0066FF" filter="url(#cyanNeon)" />
            <line x1="12" y1="70" x2="134" y2="70" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="1" />

            {barHeights.map((h, i) => (
              <motion.rect
                key={i}
                x={16 + i * 20}
                width="11"
                rx="2.5"
                fill="url(#barNeonGrad)"
                animate={{
                  y: [68 - h, 68 - Math.min(46, h + 7), 68 - h],
                  height: [h, Math.min(46, h + 7), h],
                }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
              />
            ))}
          </g>
        </motion.g>

        {/* SCREEN 3 (Mid-Lower Right): Dark-Glass Screen with Live Donut KPIs */}
        <motion.g animate={{ y: [0, -3.5, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}>
          <g transform="translate(474, 240) skewY(-8)">
            <rect
              x="0"
              y="0"
              width="138"
              height="82"
              rx="10"
              fill="url(#darkGlassScreen)"
              stroke="#8B5CF6"
              strokeWidth="1.3"
            />
            <rect x="10" y="10" width="44" height="5" rx="2.5" fill="rgba(167, 139, 250, 0.72)" />
            <circle cx="124" cy="12" r="2.8" fill="#8B5CF6" filter="url(#cyanNeon)" />

            {/* Live Donut KPI Ring */}
            <circle cx="36" cy="49" r="18" fill="none" stroke="rgba(139, 92, 246, 0.22)" strokeWidth="5" />
            <motion.circle
              cx="36"
              cy="49"
              r="18"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="113"
              animate={{ strokeDashoffset: [34, 16, 34] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              transform="rotate(-90 36 49)"
              filter="url(#cyanNeon)"
            />
            <circle cx="36" cy="49" r="6" fill="rgba(0, 240, 255, 0.3)" />

            {/* Companion KPI Bars */}
            <rect x="68" y="34" width="56" height="6" rx="3" fill="rgba(148, 163, 184, 0.18)" />
            <motion.rect
              x="68"
              y="34"
              height="6"
              rx="3"
              fill="#00F0FF"
              animate={{ width: [34, 50, 34] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />
            <rect x="68" y="47" width="56" height="6" rx="3" fill="rgba(148, 163, 184, 0.18)" />
            <motion.rect
              x="68"
              y="47"
              height="6"
              rx="3"
              fill="#8B5CF6"
              animate={{ width: [46, 28, 46] }}
              transition={{ duration: 3.6, repeat: Infinity }}
            />
            <rect x="68" y="60" width="56" height="6" rx="3" fill="rgba(148, 163, 184, 0.18)" />
            <motion.rect
              x="68"
              y="60"
              height="6"
              rx="3"
              fill="#0066FF"
              animate={{ width: [26, 44, 26] }}
              transition={{ duration: 2.9, repeat: Infinity }}
            />
          </g>
        </motion.g>

        {/* BRANCH 4 (Bottom Right): Stylized 3D Glowing Person Using Smartphone w/ Live Cyan Charts */}
        <g transform="translate(556, 302)">
          {/* Glowing Base Pad under User */}
          <ellipse cx="48" cy="110" rx="44" ry="14" fill="rgba(0, 240, 255, 0.2)" filter="url(#softAura)" />
          <ellipse cx="48" cy="110" rx="36" ry="10" fill="none" stroke="#00F0FF" strokeOpacity="0.55" strokeWidth="1.2" />

          {/* Stylized 3D Glowing Person Silhouette */}
          <g>
            {/* Head */}
            <circle
              cx="68"
              cy="28"
              r="11"
              fill="url(#figureGlowGrad)"
              stroke="#e0f2fe"
              strokeWidth="1.1"
              filter="url(#cyanNeon)"
            />
            {/* Torso & Legs */}
            <path
              d="M 54 46 C 54 40, 82 40, 82 46 L 80 76 L 76 108 L 69 108 L 68 80 L 65 108 L 58 108 L 56 76 Z"
              fill="url(#figureGlowGrad)"
              stroke="#7dd3fc"
              strokeWidth="1.1"
            />
            {/* Arms Reaching Forward to Hold Smartphone */}
            <path
              d="M 56 50 L 36 62 L 42 68"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 78 50 L 52 64 L 44 68"
              fill="none"
              stroke="#0066FF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Enlarged Glowing Smartphone Held in Hand + Holographic Mobile Analytics App */}
          <motion.g
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Phone Frame */}
            <rect
              x="2"
              y="32"
              width="42"
              height="68"
              rx="7"
              fill="#030b1f"
              stroke="#00F0FF"
              strokeWidth="1.6"
              filter="url(#cyanNeon)"
            />
            {/* Screen Inner Glow */}
            <rect x="6" y="38" width="34" height="54" rx="4" fill="#071a3d" />
            {/* App Top Bar */}
            <rect x="9" y="42" width="16" height="3.5" rx="1.5" fill="#00F0FF" />
            <circle cx="35" cy="43.5" r="1.8" fill="#34d399" />

            {/* Live Cyan Mobile Line Chart */}
            <motion.path
              d="M 9 66 L 15 58 L 22 61 L 29 50 L 37 48"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Live Cyan Mobile Mini Bars */}
            {[8, 13, 10, 15, 11].map((bh, i) => (
              <motion.rect
                key={i}
                x={9 + i * 6}
                width="4"
                rx="1"
                fill="#00F0FF"
                animate={{ y: [88 - bh, 88 - (bh + 4), 88 - bh], height: [bh, bh + 4, bh] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.18 }}
              />
            ))}
          </motion.g>
        </g>
      </svg>
    </div>
  );
}
