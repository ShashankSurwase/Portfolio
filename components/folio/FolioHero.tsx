"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Download,
  GraduationCap,
  Sparkles,
  Briefcase,
  Layers,
  ShieldCheck,
  ShoppingCart,
  BookOpen,
  Sun,
} from "lucide-react";
import { PROFILE } from "@/lib/profile";

// Site is served under /Portfolio (see next.config.ts basePath); static assets need the prefix.
const BASE = "/Portfolio";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.2 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.65.24 2.87.12 3.17.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.81 1.09.81 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.22.68.83.56A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

const SOCIALS = [
  { icon: LinkedInIcon, label: "LinkedIn", href: PROFILE.linkedinHref },
  { icon: GithubIcon, label: "GitHub", href: PROFILE.githubHref },
  { icon: Mail, label: "Email", href: PROFILE.emailHref },
];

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
    <section id="top" className="pt-24 pb-6 sm:pt-32 sm:pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-10 items-center">
        {/* Left Column: Executive Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0"
        >
          {/* Glowing pill badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-semibold tracking-wider uppercase mb-4"
            style={{
              background: "var(--fo-accent-soft)",
              border: "1px solid var(--fo-border-strong)",
              color: "var(--fo-accent)",
              boxShadow: "0 0 22px rgba(56, 189, 248, 0.20)",
            }}
          >
            <Sparkles size={13} />
            <span className="mono">{PROFILE.title}</span>
          </div>

          <p className="text-[15px] font-medium fo-muted">Hello, I&apos;m</p>
          <h1 className="mt-1 text-[38px] sm:text-[54px] leading-[1.06] font-bold break-words">
            <span className="fo-ink">{PROFILE.name}</span>
          </h1>
          <p className="mt-2.5 text-[21px] sm:text-[27px] font-bold fo-gradient-text leading-snug">
            Engineering Data Into Business Intelligence.
          </p>

          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] max-w-xl fo-body">
            Building scalable data platforms, intelligent pipelines, and decision-ready analytics that transform
            complex business operations across{" "}
            <strong className="fo-ink font-semibold">E-Commerce, EdTech, and Renewable Energy</strong> into measurable
            outcomes.
          </p>

          <p className="mt-3 text-[13px] sm:text-[13.5px] fo-muted mono">
            Discovery &rarr; Architecture &rarr; Airflow / ClickHouse / Redshift &rarr; BI &amp; Automation
          </p>

          {/* Primary Action CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="fo-btn !rounded-full">
              Explore Projects <ArrowRight size={15} />
            </a>
            <a href={PROFILE.resumeHref} target="_blank" rel="noopener noreferrer" className="fo-btn-light !rounded-full">
              <Download size={15} /> Download Resume
            </a>
            <a href="#contact" className="fo-navlink inline-flex items-center gap-1.5 text-[14.5px] font-semibold">
              Let&apos;s Connect <ArrowRight size={14} />
            </a>
          </div>

          {/* 3 Experience & Ownership Highlight Chips */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {HERO_HIGHLIGHTS.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12.5px] font-medium"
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

          {/* Compact Socials + Education Strip */}
          <div className="mt-6 pt-5 flex flex-wrap items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(56, 189, 248, 0.14)" }}>
            <div className="flex items-center gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)] hover:shadow-[0_0_18px_rgba(56,189,248,0.28)]"
                  style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] fo-muted mono">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap size={14} style={{ color: "var(--fo-accent)" }} /> PG-DBDA, C-DAC Pune
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap size={14} style={{ color: "var(--fo-accent)" }} /> B.E. Electronics, MIT Pune
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Isometric 3D Data Core Artwork + Live Floating Domain Panels */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative w-full max-w-[560px] mx-auto lg:ml-auto py-4 sm:py-6"
        >
          {/* Ambient Electric-Blue Glow Behind Data Core */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full blur-3xl opacity-55 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.34), rgba(37, 99, 235, 0.18), transparent 72%)",
            }}
          />

          {/* 3D Tilt Wrapper */}
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${tilt.x * 0.45}deg) rotateX(${-tilt.y * 0.45}deg)`,
            }}
          >
            {/* Central Glowing 3D Isometric Data Core */}
            <div className="relative mx-auto w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/hero-datacore.webp`}
                alt="3D Isometric Data Engineering Hub connecting E-Commerce, EdTech, and Renewable Energy pipelines"
                width={1152}
                height={864}
                className="w-full h-auto select-none pointer-events-none"
                style={{
                  maskImage: "radial-gradient(ellipse 76% 74% at 50% 50%, #000 58%, transparent 98%)",
                  WebkitMaskImage: "radial-gradient(ellipse 76% 74% at 50% 50%, #000 58%, transparent 98%)",
                }}
              />
            </div>

            {/* Floating Panel 1: E-Commerce SSOT (Top Left) */}
            <motion.a
              href="#projects"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute top-3 left-0 sm:-left-2 w-[188px] p-3 rounded-xl backdrop-blur-md transition-colors hover:border-[#38bdf8]"
              style={{
                background: "rgba(6, 17, 42, 0.84)",
                border: "1px solid rgba(56, 189, 248, 0.42)",
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.65), 0 0 18px rgba(56, 189, 248, 0.16)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#38bdf8]">
                  <ShoppingCart size={12} /> E-Commerce SSOT
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <svg viewBox="0 0 140 28" className="w-full h-6 mb-1.5" aria-hidden="true">
                <defs>
                  <linearGradient id="ecomSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M2 24 L26 18 L52 20 L78 11 L106 13 L138 4 L138 28 L2 28 Z" fill="url(#ecomSpark)" />
                <path d="M2 24 L26 18 L52 20 L78 11 L106 13 L138 4" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="flex items-center justify-between text-[10.5px] mono fo-muted">
                <span>31+ Sources</span>
                <span className="text-white font-semibold">30 BI Views</span>
              </div>
            </motion.a>

            {/* Floating Panel 2: EdTech & Academic AI (Top Right) */}
            <motion.a
              href="#projects"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="hidden sm:block absolute top-6 right-0 sm:-right-2 w-[192px] p-3 rounded-xl backdrop-blur-md transition-colors hover:border-[#a78bfa]"
              style={{
                background: "rgba(12, 16, 46, 0.84)",
                border: "1px solid rgba(168, 85, 247, 0.42)",
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.65), 0 0 18px rgba(139, 92, 246, 0.16)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#c4b5fd]">
                  <BookOpen size={12} /> EdTech Analytics
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              </div>
              <div className="flex items-end gap-1.5 h-6 mb-1.5 px-0.5" aria-hidden="true">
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

            {/* Floating Panel 3: Solar Cloud Data Eng (Bottom Right) */}
            <motion.a
              href="#projects"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="hidden sm:block absolute bottom-3 right-2 sm:right-0 w-[200px] p-3 rounded-xl backdrop-blur-md transition-colors hover:border-[#fbbf24]"
              style={{
                background: "rgba(10, 19, 44, 0.86)",
                border: "1px solid rgba(251, 191, 36, 0.42)",
                boxShadow: "0 10px 28px rgba(2, 6, 23, 0.65), 0 0 18px rgba(245, 158, 11, 0.14)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#fbbf24]">
                  <Sun size={12} /> Solar Cloud ETL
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

          {/* Mobile Domain Strip (compact fallback for <sm screens) */}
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
