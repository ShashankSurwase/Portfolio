"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Briefcase,
  Database,
  BarChart3,
  Workflow,
  ArrowRight,
} from "lucide-react";
import {
  HeroSourcesHub,
  HeroBiOutput,
  HeroLowerConduitBridge,
} from "@/components/folio/HeroDataCoreVisual";

const WHAT_I_DO = [
  {
    icon: Database,
    title: "Data Engineering",
    text: "I connect your portals, spreadsheets and cloud tools into one reliable source of truth.",
    accent: "#38bdf8",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    text: "I turn that data into clear dashboards, so you can see what\u2019s working and decide what to do next.",
    accent: "#a78bfa",
  },
  {
    icon: Workflow,
    title: "Automation & AI",
    text: "I replace manual reports with automated pipelines and smart AI workflows that save hours.",
    accent: "#34d399",
  },
];

const WHY_IT_MATTERS = [
  {
    label: "Today",
    text: "less manual work and fewer errors.",
    accent: "#38bdf8",
  },
  {
    label: "Tomorrow",
    text: "data you can reuse for new ideas, products and decisions.",
    accent: "#60a5fa",
  },
  {
    label: "Always",
    text: "a connected business that\u2019s ready to grow.",
    accent: "#34d399",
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
      className="relative overflow-hidden pt-20 pb-2 sm:pt-[76px] lg:pt-[80px] lg:flex-1 lg:flex lg:items-center"
    >
      {/* Subtle Cursor Glow Spotlight across Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(560px circle at ${cursor.x}px ${cursor.y}px, rgba(56, 189, 248, 0.10), rgba(37, 99, 235, 0.04) 45%, transparent 72%)`,
        }}
      />

      {/* Non-Overlapping 3-Zone Wide Container + Lower-Edge Left-to-Right Pipeline Bridge */}
      <div className="relative w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lower-Edge Animated Conduits Connecting Left Cloud-DB Hub -> Right BI & Mobile */}
        <HeroLowerConduitBridge />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_minmax(460px,530px)_1fr] xl:grid-cols-[1fr_560px_1fr] gap-4 lg:gap-5 xl:gap-8 items-center">
          {/* LEFT ZONE (Desktop): 6 Sources -> Cloud-DB Hub (Zero Text Overlap) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="hidden lg:flex items-center justify-start"
          >
            <div className="w-full max-w-[460px]">
              <HeroSourcesHub />
            </div>
          </motion.div>

          {/* CENTER ZONE: Unobstructed Hero Copy Above Lower Connecting Conduits */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 py-1 sm:py-2 lg:pb-14 flex flex-col items-center text-center w-full mx-auto"
          >
            {/* Experience Badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase mb-2.5"
              style={{
                background: "var(--fo-accent-soft)",
                border: "1px solid var(--fo-border-strong)",
                color: "var(--fo-accent)",
                boxShadow: "0 0 20px rgba(56, 189, 248, 0.22)",
              }}
            >
              <Briefcase size={12} />
              <span className="mono">5+ Years Experience</span>
            </div>

            <h1 className="text-[30px] sm:text-[38px] xl:text-[42px] leading-[1.08] font-bold tracking-tight">
              <span className="fo-ink block">Engineering Data Into</span>
              <span className="fo-gradient-text block mt-0.5">Business Intelligence.</span>
            </h1>

            <p className="mt-1.5 text-[15px] sm:text-[17px] font-semibold text-sky-300 leading-snug">
              Connected data. Easier work. Future-ready growth.
            </p>

            <p className="mt-2 text-[13.5px] sm:text-[14.5px] leading-[1.55] max-w-xl fo-body">
              I help businesses bring their data together, automate repeat work and make better decisions, so daily
              work gets simpler and growth gets easier.
            </p>

            {/* What I Do */}
            <div className="mt-3.5 w-full text-left">
              <div className="text-[11px] font-bold uppercase tracking-widest mono fo-accent mb-2 text-center">
                What I do
              </div>
              <div className="space-y-1.5">
                {WHAT_I_DO.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="px-3 py-2 rounded-xl flex items-start gap-2.5 backdrop-blur-md transition-colors hover:border-sky-400/50"
                      style={{
                        background: "rgba(8, 19, 44, 0.72)",
                        border: "1px solid rgba(56, 189, 248, 0.24)",
                      }}
                    >
                      <span
                        className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${item.accent}20`, color: item.accent }}
                      >
                        <Icon size={13} />
                      </span>
                      <div className="text-[12.5px] sm:text-[13px] leading-snug">
                        <strong className="fo-ink font-semibold">{item.title}: </strong>
                        <span className="fo-muted">{item.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Why It Matters */}
            <div className="mt-3.5 w-full">
              <div className="text-[11px] font-bold uppercase tracking-widest mono fo-accent mb-2 text-center">
                Why it matters
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-left">
                {WHY_IT_MATTERS.map((m) => (
                  <div
                    key={m.label}
                    className="px-3 py-2 rounded-xl backdrop-blur-md"
                    style={{
                      background: "rgba(8, 19, 44, 0.68)",
                      border: `1px solid ${m.accent}38`,
                    }}
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider mono" style={{ color: m.accent }}>
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-[11.5px] fo-body leading-snug">{m.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Closing Line */}
            <div className="mt-3.5 inline-flex items-center gap-2 text-[13.5px] sm:text-[14.5px] font-bold">
              <Sparkles size={14} style={{ color: "var(--fo-accent)" }} />
              <span className="fo-gradient-text">Connect once. Automate more. Grow further.</span>
              <ArrowRight size={14} style={{ color: "var(--fo-accent)" }} />
            </div>
          </motion.div>

          {/* RIGHT ZONE (Desktop): BI Dashboards & Smartphone (Zero Text Overlap) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="hidden lg:flex items-center justify-end"
          >
            <div className="w-full max-w-[440px]">
              <HeroBiOutput />
            </div>
          </motion.div>
        </div>

        {/* Mobile / Tablet Paired Pipeline Flow (<lg) */}
        <div className="grid grid-cols-[1.15fr_auto_0.95fr] items-center gap-2 mt-4 lg:hidden max-w-xl mx-auto w-full">
          <HeroSourcesHub />
          <div className="flex flex-col items-center gap-1 px-0.5">
            <div className="w-6 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
            <ArrowRight size={13} className="text-sky-400" />
          </div>
          <HeroBiOutput />
        </div>
      </div>
    </section>
  );
}
