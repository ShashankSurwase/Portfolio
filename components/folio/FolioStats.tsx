"use client";
import { useEffect, useRef, useState } from "react";
import { TrendingUp, GitBranch, Sun, Zap } from "lucide-react";

interface StatItem {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  fallback: string;
  label: string;
  desc: string;
  icon: typeof TrendingUp;
}

const STATS: StatItem[] = [
  {
    target: 1.05,
    decimals: 2,
    prefix: "$",
    suffix: "M",
    fallback: "$1.05M",
    label: "Revenue recovered",
    desc: "for a client through one data fix",
    icon: TrendingUp,
  },
  {
    target: 131,
    decimals: 0,
    fallback: "131",
    label: "Automated pipelines",
    desc: "running in production daily",
    icon: GitBranch,
  },
  {
    target: 245,
    decimals: 0,
    fallback: "245",
    label: "Solar plants monitored",
    desc: "with data ready in under 10 minutes",
    icon: Sun,
  },
  {
    target: 120,
    decimals: 0,
    suffix: "+",
    fallback: "120+",
    label: "Hours saved monthly",
    desc: "manual work replaced by automation",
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
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-6 sm:py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          ref={ref}
          className="fo-card rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x overflow-hidden"
          style={{ borderColor: "var(--fo-border-strong)" }}
        >
          {STATS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="p-5 sm:p-6 text-center lg:text-left transition-colors hover:bg-[var(--fo-accent-soft)]"
                style={{ borderColor: "var(--fo-border)" }}
              >
                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "var(--fo-accent-soft)", color: "var(--fo-accent)" }}
                  >
                    <Icon size={16} />
                  </span>
                  <div className="text-[30px] sm:text-[36px] font-extrabold tracking-tight mono tnum fo-gradient-text">
                    <AnimatedNumber item={s} active={seen} />
                  </div>
                </div>
                <div className="mt-2 text-[14.5px] font-semibold fo-ink">{s.label}</div>
                <div className="mt-0.5 text-[12.5px] fo-muted">{s.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
