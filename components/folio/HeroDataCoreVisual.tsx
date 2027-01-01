"use client";
import React from "react";
import { motion } from "framer-motion";

const BASE = "/Portfolio";

/**
 * Seamless Transparent RGBA 3D Holographic Earth Globe Hero Backdrop:
 * - Left 40% is 100% alpha=0 transparent so Hero copy sits cleanly with full contrast.
 * - Right side features the glowing 3D holographic Earth globe with electric-blue, cyan,
 *   and subtle violet telemetry networks + gently animated orbital rings & data packets.
 */
export default function HeroDataCoreVisual() {
  const globeCx = 994;
  const globeCy = 378;

  return (
    <div className="relative w-full aspect-[1344/756] select-none pointer-events-none">
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full"
      >
        {/* True Transparent RGBA Holographic Globe */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE}/hero-globe.webp`}
          alt="3D holographic Earth globe with electric blue, cyan, and violet data telemetry networks"
          width={1344}
          height={756}
          className="w-full h-full object-contain"
        />

        {/* Subtle Animated Orbital Telemetry Rings & City Node Pulses */}
        <svg
          viewBox="0 0 1344 756"
          className="absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="globeGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <path
              id="orbitPath1"
              d={`M ${globeCx - 315} ${globeCy} A 315 108 0 1 0 ${globeCx + 315} ${globeCy} A 315 108 0 1 0 ${globeCx - 315} ${globeCy}`}
            />
            <path
              id="orbitPath2"
              d={`M ${globeCx - 295} ${globeCy} A 295 98 0 1 0 ${globeCx + 295} ${globeCy} A 295 98 0 1 0 ${globeCx - 295} ${globeCy}`}
            />
          </defs>

          {/* Tilted Cyan Orbital Ring 1 */}
          <g transform={`rotate(-16 ${globeCx} ${globeCy})`}>
            <motion.ellipse
              cx={globeCx}
              cy={globeCy}
              rx="315"
              ry="108"
              fill="none"
              stroke="#38bdf8"
              strokeOpacity="0.32"
              strokeWidth="1.2"
              strokeDasharray="8 14"
              animate={{ strokeDashoffset: [0, -44] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            <circle r="3.6" fill="#bae6fd" filter="url(#globeGlow)">
              <animateMotion dur="9s" repeatCount="indefinite">
                <mpath href="#orbitPath1" />
              </animateMotion>
            </circle>
          </g>

          {/* Counter-Tilted Violet/Blue Orbital Ring 2 */}
          <g transform={`rotate(19 ${globeCx} ${globeCy})`}>
            <motion.ellipse
              cx={globeCx}
              cy={globeCy}
              rx="295"
              ry="98"
              fill="none"
              stroke="#8b5cf6"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="6 16"
              animate={{ strokeDashoffset: [0, 44] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
            />
            <circle r="3.2" fill="#a78bfa" filter="url(#globeGlow)">
              <animateMotion dur="11s" begin="2.5s" repeatCount="indefinite">
                <mpath href="#orbitPath2" />
              </animateMotion>
            </circle>
          </g>

          {/* Softly Pulsing City Network Telemetry Nodes */}
          {[
            { cx: 882, cy: 294, color: "#38bdf8", delay: 0.0 },
            { cx: 1094, cy: 278, color: "#7dd3fc", delay: 0.7 },
            { cx: 924, cy: 438, color: "#60a5fa", delay: 1.3 },
            { cx: 1118, cy: 446, color: "#a78bfa", delay: 0.4 },
          ].map((node, i) => (
            <motion.circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r="4"
              fill={node.color}
              filter="url(#globeGlow)"
              animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.8, 1.35, 0.8] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: node.delay }}
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
