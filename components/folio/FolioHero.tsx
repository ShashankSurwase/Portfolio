"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Briefcase,
  Layers,
  ShieldCheck,
  Cpu,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import HeroDataCoreVisual from "@/components/folio/HeroDataCoreVisual";

const HERO_PILLARS = [
  { icon: Briefcase, label: "5+ Years Experience", accent: "#38bdf8" },
  { icon: Layers, label: "3 Industry Domains", accent: "#a78bfa" },
  { icon: ShieldCheck, label: "End-to-End Ownership", accent: "#34d399" },
];

const QUICK_HIGHLIGHTS = [
  {
    icon: Cpu,
    text: "Turning disconnected portals, spreadsheets & cloud streams into one reliable source of truth.",
  },
  {
    icon: BarChart3,
    text: "Replacing hours of manual reporting with automated pipelines, clear dashboards & smart AI workflows.",
  },
];

export default function FolioHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((c) => ({ ...c, active: false }))}
      className="relative overflow-hidden pt-20 pb-3 sm:pt-24 sm:pb-5"
    >
      {/* Interactive Cursor Glow Spotlight across entire Hero (matches Contact section theme) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(56, 189, 248, 0.12), rgba(37, 99, 235, 0.04) 45%, transparent 72%)`,
        }}
      />

      {/* Desktop Full-Bleed Right-Aligned Architecture Backdrop (Zero Box, Seamless #020617 Fades) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none absolute inset-y-0 right-0 w-[63%] xl:w-[61%] z-0 items-center justify-end pr-2 xl:pr-6 pt-12"
      >
        <div className="relative w-full max-w-[900px]">
          <HeroDataCoreVisual />

          {/* Smooth multi-edge fades melting seamlessly into #020617 theme */}
          <div
            className="absolute inset-y-0 left-0 w-44"
            style={{
              background:
                "linear-gradient(90deg, #020617 0%, rgba(2, 6, 23, 0.85) 38%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-y-0 right-0 w-16"
            style={{
              background: "linear-gradient(270deg, #020617 0%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-16"
            style={{
              background: "linear-gradient(to bottom, #020617 0%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{
              background: "linear-gradient(to top, #020617 0%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Foreground Content Container */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="lg:w-[46%] xl:w-[44%] py-2 sm:py-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0"
          >
            {/* Role Pill Badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase mb-3.5"
              style={{
                background: "var(--fo-accent-soft)",
                border: "1px solid var(--fo-border-strong)",
                color: "var(--fo-accent)",
                boxShadow: "0 0 22px rgba(56, 189, 248, 0.24)",
              }}
            >
              <Sparkles size={12} />
              <span className="mono">Data Engineer &middot; Analytics Engineer &middot; Automation</span>
            </div>

            <h1 className="text-[34px] sm:text-[46px] xl:text-[52px] leading-[1.07] font-bold tracking-tight">
              <span className="fo-ink block">Engineering Data Into</span>
              <span className="fo-gradient-text block mt-0.5">Business Intelligence.</span>
            </h1>

            <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.6] max-w-xl fo-body">
              I design the behind-the-scenes data engines and decision-ready analytics that modern businesses run on
              across <strong className="fo-ink font-semibold">E-Commerce, Education, and Renewable Energy</strong>.
            </p>

            {/* 2 Concise One-Line Showcase Highlights */}
            <div className="mt-3.5 space-y-2 max-w-xl">
              {QUICK_HIGHLIGHTS.map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] fo-muted leading-snug"
                >
                  <CheckCircle2
                    size={15}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "var(--fo-accent)" }}
                  />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Redesigned 3 Showcase Pillar Chips */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {HERO_PILLARS.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[12.5px] font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg, rgba(12, 27, 60, 0.85), rgba(7, 17, 42, 0.78))",
                    border: `1px solid ${item.accent}44`,
                    color: "var(--fo-ink)",
                    boxShadow: "0 4px 16px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255,255,255,0.06)",
                  }}
                >
                  <span
                    className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.accent}22`, color: item.accent }}
                  >
                    <item.icon size={12} />
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mobile / Tablet Visual Fallback (<lg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-4 lg:hidden"
        >
          <HeroDataCoreVisual />
        </motion.div>
      </div>
    </section>
  );
}
