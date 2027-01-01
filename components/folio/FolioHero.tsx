"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Briefcase,
  Layers,
  ShieldCheck,
  ShoppingCart,
  BookOpen,
  Sun,
} from "lucide-react";

const BASE = "/Portfolio";

const HERO_HIGHLIGHTS = [
  { icon: Briefcase, label: "5+ Years Experience" },
  { icon: Layers, label: "3 Industry Domains" },
  { icon: ShieldCheck, label: "End-to-End Ownership" },
];

export default function FolioHero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section id="top" className="pt-24 pb-4 sm:pt-32 sm:pb-6 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-6 items-center">
        {/* Left Column: Clean First-Impression Hook */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0 relative z-10"
        >
          {/* Role Pill Badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-[11.5px] font-semibold tracking-wider uppercase mb-5"
            style={{
              background: "var(--fo-accent-soft)",
              border: "1px solid var(--fo-border-strong)",
              color: "var(--fo-accent)",
              boxShadow: "0 0 22px rgba(56, 189, 248, 0.22)",
            }}
          >
            <Sparkles size={13} />
            <span className="mono">Data Engineer &middot; Analytics Engineer &middot; Automation</span>
          </div>

          <h1 className="text-[38px] sm:text-[52px] lg:text-[56px] leading-[1.08] font-bold tracking-tight">
            <span className="fo-ink block">Engineering Data Into</span>
            <span className="fo-gradient-text block mt-1">Business Intelligence.</span>
          </h1>

          <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.7] max-w-xl fo-body">
            I design the behind-the-scenes data systems, automated workflows, and clear analytics that modern
            businesses run on — turning scattered information across{" "}
            <strong className="fo-ink font-semibold">E-Commerce, Education, and Renewable Energy</strong> into
            reliable decisions teams can trust.
          </p>

          {/* Primary Action CTAs (Explore Projects + Let's Connect) */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="fo-btn !rounded-full">
              Explore Projects <ArrowRight size={15} />
            </a>
            <a href="#contact" className="fo-btn-light !rounded-full">
              Let&apos;s Connect <ArrowRight size={15} />
            </a>
          </div>

          {/* 3 Trust & Ownership Chips */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {HERO_HIGHLIGHTS.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium backdrop-blur-md"
                style={{
                  background: "var(--fo-card)",
                  border: "1px solid var(--fo-border)",
                  color: "var(--fo-body)",
                }}
              >
                <item.icon size={13} style={{ color: "var(--fo-accent)" }} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Large Seamlessly Blended 3D Data Core + Floating Domain Previews */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative w-full max-w-[640px] mx-auto lg:mr-[-24px] py-2"
        >
          {/* Ambient Electric-Blue Glow Behind Data Core */}
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full blur-3xl opacity-45 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.32), rgba(37, 99, 235, 0.16), transparent 70%)",
            }}
          />

          {/* 3D Tilt Wrapper */}
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1100px) rotateY(${tilt.x * 0.4}deg) rotateX(${-tilt.y * 0.4}deg)`,
            }}
          >
            {/* Central Glowing 3D Isometric Data Core (mix-blend-screen melts dark bg into canvas theme) */}
            <div className="relative mx-auto w-full lg:scale-[1.08]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/hero-datacore.webp`}
                alt="3D Isometric Data Engineering Hub connecting E-Commerce, EdTech, and Renewable Energy"
                width={1152}
                height={864}
                className="w-full h-auto select-none pointer-events-none mix-blend-screen"
                style={{
                  maskImage: "radial-gradient(ellipse 68% 66% at 50% 50%, #000 36%, transparent 88%)",
                  WebkitMaskImage: "radial-gradient(ellipse 68% 66% at 50% 50%, #000 36%, transparent 88%)",
                }}
              />
            </div>

            {/* Floating Panel 1: E-Commerce (Top Left) */}
            <motion.a
              href="#projects"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute top-4 left-0 w-[184px] p-3 rounded-xl backdrop-blur-md transition-all hover:border-[#38bdf8] hover:scale-[1.03]"
              style={{
                background: "rgba(6, 17, 42, 0.72)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.55), 0 0 18px rgba(56, 189, 248, 0.14)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#38bdf8]">
                  <ShoppingCart size={12} /> E-Commerce
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <svg viewBox="0 0 140 26" className="w-full h-5 mb-1.5" aria-hidden="true">
                <defs>
                  <linearGradient id="ecomSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M2 22 L26 16 L52 18 L78 10 L106 12 L138 3 L138 26 L2 26 Z" fill="url(#ecomSpark)" />
                <path d="M2 22 L26 16 L52 18 L78 10 L106 12 L138 3" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="flex items-center justify-between text-[10.5px] mono fo-muted">
                <span>31+ Sources</span>
                <span className="text-white font-semibold">30 BI Views</span>
              </div>
            </motion.a>

            {/* Floating Panel 2: EdTech (Top Right) */}
            <motion.a
              href="#projects"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="hidden sm:block absolute top-6 right-0 w-[184px] p-3 rounded-xl backdrop-blur-md transition-all hover:border-[#a78bfa] hover:scale-[1.03]"
              style={{
                background: "rgba(12, 16, 46, 0.72)",
                border: "1px solid rgba(168, 85, 247, 0.4)",
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.55), 0 0 18px rgba(139, 92, 246, 0.14)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#c4b5fd]">
                  <BookOpen size={12} /> EdTech &amp; AI
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              </div>
              <div className="flex items-end gap-1.5 h-5 mb-1.5 px-0.5" aria-hidden="true">
                {[38, 56, 48, 72, 64, 88, 96].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: i >= 5 ? "linear-gradient(180deg, #c4b5fd, #7c3aed)" : "rgba(167, 139, 250, 0.35)",
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[10.5px] mono fo-muted">
                <span>3,000+ Students</span>
                <span className="text-white font-semibold">~30m OMR</span>
              </div>
            </motion.a>

            {/* Floating Panel 3: Renewable Energy (Bottom Right) */}
            <motion.a
              href="#projects"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="hidden sm:block absolute bottom-4 right-2 w-[196px] p-3 rounded-xl backdrop-blur-md transition-all hover:border-[#fbbf24] hover:scale-[1.03]"
              style={{
                background: "rgba(10, 19, 44, 0.74)",
                border: "1px solid rgba(251, 191, 36, 0.4)",
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.55), 0 0 18px rgba(245, 158, 11, 0.14)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#fbbf24]">
                  <Sun size={12} /> Solar Energy
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              </div>
              <div className="text-[11px] mono text-slate-200 truncate mb-1">
                SFTP &rarr; S3 &rarr; Lambda &rarr; Redshift
              </div>
              <div className="flex items-center justify-between text-[10.5px] mono fo-muted">
                <span>50+ Plants</span>
                <span className="text-white font-semibold">~250 Inverters</span>
              </div>
            </motion.a>
          </div>

          {/* Mobile Domain Strip */}
          <div className="grid grid-cols-3 gap-2 mt-2 sm:hidden">
            <div className="p-2.5 rounded-xl text-center" style={{ background: "var(--fo-card)", border: "1px solid rgba(56, 189, 248, 0.35)" }}>
              <div className="text-[11px] font-bold text-[#38bdf8]">E-Commerce</div>
              <div className="text-[10px] fo-muted mono mt-0.5">31+ Sources</div>
            </div>
            <div className="p-2.5 rounded-xl text-center" style={{ background: "var(--fo-card)", border: "1px solid rgba(168, 85, 247, 0.35)" }}>
              <div className="text-[11px] font-bold text-[#c4b5fd]">EdTech</div>
              <div className="text-[10px] fo-muted mono mt-0.5">3,000+ Students</div>
            </div>
            <div className="p-2.5 rounded-xl text-center" style={{ background: "var(--fo-card)", border: "1px solid rgba(251, 191, 36, 0.35)" }}>
              <div className="text-[11px] font-bold text-[#fbbf24]">Solar Cloud</div>
              <div className="text-[10px] fo-muted mono mt-0.5">50+ Plants</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
