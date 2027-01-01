"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Database, GitBranch, Sun, Zap } from "lucide-react";

interface StatItem {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  fallback: string;
  label: string;
  desc: string;
  badge: string;
  accent: string;
  glow: string;
  softBg: string;
  border: string;
  fillPercent: number;
  icon: typeof Database;
}

const STATS: StatItem[] = [
  {
    target: 300,
    decimals: 0,
    suffix: "+",
    fallback: "300+",
    label: "Tables Monitored",
    desc: "with SLA, duplicacy & anomaly checks",
    badge: "GOVERNED",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.28)",
    softBg: "rgba(56, 189, 248, 0.14)",
    border: "rgba(56, 189, 248, 0.34)",
    fillPercent: 92,
    icon: Database,
  },
  {
    target: 131,
    decimals: 0,
    fallback: "131",
    label: "Automated Pipelines",
    desc: "running in production daily",
    badge: "PRODUCTION",
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.28)",
    softBg: "rgba(59, 130, 246, 0.14)",
    border: "rgba(96, 165, 250, 0.34)",
    fillPercent: 88,
    icon: GitBranch,
  },
  {
    target: 50,
    decimals: 0,
    suffix: "+",
    fallback: "50+",
    label: "Solar Plants Synced",
    desc: "~250 inverters via SFTP → Redshift",
    badge: "CLOUD ETL",
    accent: "#fbbf24",
    glow: "rgba(251, 191, 36, 0.26)",
    softBg: "rgba(245, 158, 11, 0.14)",
    border: "rgba(251, 191, 36, 0.34)",
    fillPercent: 82,
    icon: Sun,
  },
  {
    target: 120,
    decimals: 0,
    suffix: "+",
    fallback: "120+",
    label: "Hours Saved Monthly",
    desc: "manual work replaced by automation",
    badge: "IMPACT",
    accent: "#34d399",
    glow: "rgba(52, 211, 153, 0.28)",
    softBg: "rgba(16, 185, 129, 0.14)",
    border: "rgba(52, 211, 153, 0.34)",
    fillPercent: 95,
    icon: Zap,
  },
];

function AnimatedNumber({ item, active }: { item: StatItem; active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVal(item.target);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(item.target * eased);
      if (t < 1) raf = requestAnimationFrame(step);
      else setVal(item.target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, item.target]);

  if (!active) return <>{item.fallback}</>;
  const formatted = item.decimals ? val.toFixed(item.decimals) : Math.round(val).toString();
  return (
    <>
      {item.prefix ?? ""}
      {formatted}
      {item.suffix ?? ""}
    </>
  );
}

export default function FolioStats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="pt-2 pb-12 sm:pt-4 sm:pb-16 relative z-10">
      <div ref={ref} className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 18 }}
                animate={seen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl p-5 sm:p-6 overflow-hidden backdrop-blur-xl transition-all duration-300"
                style={{
                  background: "linear-gradient(155deg, rgba(10, 24, 54, 0.82), rgba(6, 15, 36, 0.72))",
                  border: `1px solid ${s.border}`,
                  boxShadow: "0 10px 30px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
                }}
              >
                {/* Top Luminous Accent Strip */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-5 right-5 h-[2px] rounded-full opacity-75 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${s.accent}, transparent)`,
                  }}
                />

                {/* Subtle Radial Hover Spotlight */}
                <div
                  aria-hidden="true"
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-45 transition-opacity pointer-events-none"
                  style={{ background: s.accent }}
                />

                {/* Header Row: Icon + Live Status Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: s.softBg,
                      color: s.accent,
                      border: `1px solid ${s.border}`,
                      boxShadow: `0 0 16px ${s.glow}`,
                    }}
                  >
                    <Icon size={18} />
                  </span>

                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider mono"
                    style={{
                      background: s.softBg,
                      color: s.accent,
                      border: `1px solid ${s.border}`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: s.accent }}
                    />
                    {s.badge}
                  </span>
                </div>

                {/* Big Animated Number */}
                <div
                  className="text-[34px] sm:text-[38px] font-extrabold leading-none tracking-tight mono tnum"
                  style={{
                    color: "#ffffff",
                    textShadow: `0 0 24px ${s.glow}`,
                  }}
                >
                  <AnimatedNumber item={s} active={seen} />
                </div>

                {/* Label & Description */}
                <div className="mt-2.5 text-[15px] font-bold fo-ink">{s.label}</div>
                <div className="mt-1 text-[12.5px] fo-muted leading-snug">{s.desc}</div>

                {/* Animated Progress Signal Bar */}
                <div
                  className="mt-4 h-1.5 w-full rounded-full overflow-hidden"
                  style={{ background: "rgba(148, 163, 184, 0.14)" }}
                >
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={seen ? { width: `${s.fillPercent}%` } : { width: "0%" }}
                    transition={{ duration: 1.1, delay: 0.15 + idx * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${s.accent}, #ffffff)`,
                      boxShadow: `0 0 10px ${s.accent}`,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
