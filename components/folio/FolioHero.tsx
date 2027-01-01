"use client";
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
  return (
    <section id="top" className="pt-20 pb-2 sm:pt-24 sm:pb-3 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-6 lg:gap-8 items-center">
        {/* Left Column: Crisp First-Impression Hook Fitted for One Laptop Screen */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="min-w-0 relative z-10"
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

          <h1 className="text-[34px] sm:text-[46px] lg:text-[50px] leading-[1.07] font-bold tracking-tight">
            <span className="fo-ink block">Engineering Data Into</span>
            <span className="fo-gradient-text block mt-0.5">Business Intelligence.</span>
          </h1>

          <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.6] max-w-xl fo-body">
            I design the behind-the-scenes data engines and decision-ready analytics that modern businesses run on
            across <strong className="fo-ink font-semibold">E-Commerce, Education, and Renewable Energy</strong>.
          </p>

          {/* 2 Concise One-Line Showcase Highlights (Clear for Both Tech & Non-Tech Visitors) */}
          <div className="mt-3.5 space-y-2 max-w-xl">
            {QUICK_HIGHLIGHTS.map((item) => (
              <div key={item.text} className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] fo-muted leading-snug">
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
                  boxShadow: `0 4px 16px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255,255,255,0.06)`,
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

        {/* Right Column: Seamless Looping 3D Isometric Animated Data Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="relative w-full flex items-center justify-center"
        >
          <HeroDataCoreVisual />
        </motion.div>
      </div>
    </section>
  );
}
