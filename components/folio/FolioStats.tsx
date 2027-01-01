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
  icon: typeof Database;
}

const STATS: StatItem[] = [
  {
    target: 300,
    decimals: 0,
    suffix: "+",
    fallback: "300+",
    label: "Tables Monitored",
    desc: "SLA, duplicacy & anomaly checks",
    badge: "GOVERNED",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.28)",
    softBg: "rgba(56, 189, 248, 0.14)",
    border: "rgba(56, 189, 248, 0.34)",
    icon: Database,
  },
  {
    target: 131,
    decimals: 0,
    fallback: "131",
    label: "Automated Pipelines",
    desc: "Running in production daily",
    badge: "PRODUCTION",
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.28)",
    softBg: "rgba(59, 130, 246, 0.14)",
    border: "rgba(96, 165, 250, 0.34)",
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
    icon: Sun,
  },
  {
    target: 120,
    decimals: 0,
    suffix: "+",
    fallback: "120+",
    label: "Hours Saved Monthly",
    desc: "Manual work replaced by automation",
    badge: "IMPACT",
    accent: "#34d399",
    glow: "rgba(52, 211, 153, 0.28)",
    softBg: "rgba(16, 185, 129, 0.14)",
    border: "rgba(52, 211, 153, 0.34)",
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
    const duration = 1100;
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
    <section className="pt-2 pb-5 sm:pt-3 sm:pb-6 lg:pb-7 relative z-10">
      <div ref={ref} className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                animate={seen ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -3, scale: 1.01 }}
                className="group relative rounded-xl px-4 py-3.5 overflow-hidden backdrop-blur-xl transition-all duration-300"
                style={{
                  background: "linear-gradient(145deg, rgba(10, 24, 54, 0.80), rgba(6, 15, 36, 0.70))",
                  border: `1px solid ${s.border}`,
                  boxShadow: "0 8px 22px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
                }}
              >
                {/* Top Luminous Accent Strip */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-4 right-4 h-[2px] rounded-full opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${s.accent}, transparent)`,
                  }}
                />

                {/* Hover Shimmer Sweep */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent rotate-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"
                />

                {/* Compact Top Row: Icon + Number + Live Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: s.softBg,
                        color: s.accent,
                        border: `1px solid ${s.border}`,
                        boxShadow: `0 0 12px ${s.glow}`,
                      }}
                    >
                      <Icon size={15} />
                    </span>
                    <span
                      className="text-[24px] sm:text-[28px] font-extrabold leading-none tracking-tight mono tnum"
                      style={{
                        color: "#ffffff",
                        textShadow: `0 0 18px ${s.glow}`,
                      }}
                    >
                      <AnimatedNumber item={s} active={seen} />
                    </span>
                  </div>

                  <span
                    className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold tracking-wider mono flex-shrink-0"
                    style={{
                      background: s.softBg,
                      color: s.accent,
                      border: `1px solid ${s.border}`,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: s.accent }} />
                    {s.badge}
                  </span>
                </div>

                {/* Compact Label & Single-Line Description */}
                <div className="mt-2 text-[13.5px] font-bold fo-ink leading-tight truncate">{s.label}</div>
                <div className="mt-0.5 text-[11.5px] fo-muted leading-tight truncate">{s.desc}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
