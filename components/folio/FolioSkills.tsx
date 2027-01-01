"use client";
import React, { useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowLeftRight,
  BarChart3,
  Boxes,
  Code2,
  Database,
  FileSpreadsheet,
  Fingerprint,
  LayoutGrid,
  Lock,
  Pause,
  Play,
  Plug,
  Radio,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Star,
  Table2,
  Warehouse,
  Workflow,
  Zap,
} from "lucide-react";

const LOGO_BASE = "/Portfolio/logos";

type IconComponent = React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;

interface SkillItem {
  name: string;
  logo?: string;
  icon?: IconComponent;
  badgeText?: string;
  badgeColor?: string;
}

interface TelemetryLane {
  id: string;
  title: string;
  accent: string;
  glow: string;
  softBg: string;
  border: string;
  duration: string;
  icon: IconComponent;
  items: SkillItem[];
}

const LANES: TelemetryLane[] = [
  {
    id: "programming",
    title: "Programming & Automation",
    accent: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.32)",
    softBg: "rgba(6, 182, 212, 0.12)",
    border: "rgba(6, 182, 212, 0.36)",
    duration: "30s",
    icon: Code2,
    items: [
      { name: "Python", logo: "python.svg" },
      { name: "SQL", logo: "database.svg" },
      { name: "FastAPI", logo: "fastapi.svg" },
      { name: "REST APIs", icon: Plug, badgeColor: "#22d3ee" },
      { name: "ETL Pipelines", icon: Workflow, badgeColor: "#06b6d4" },
      { name: "Selenium", logo: "selenium.svg" },
      { name: "Playwright", logo: "playwright.svg" },
      { name: "HTML / Jinja2", logo: "html5.svg" },
      { name: "Bash / Shell", logo: "bash.svg" },
    ],
  },
  {
    id: "data-cloud",
    title: "Data Engineering & Cloud",
    accent: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.34)",
    softBg: "rgba(59, 130, 246, 0.12)",
    border: "rgba(59, 130, 246, 0.38)",
    duration: "38s",
    icon: Database,
    items: [
      { name: "Apache Airflow", logo: "airflow.svg" },
      { name: "AWS", logo: "aws.svg" },
      { name: "Amazon Redshift", logo: "redshift.svg" },
      { name: "AWS Lambda", logo: "awslambda.svg" },
      { name: "AWS S3", logo: "amazons3.svg" },
      { name: "ClickHouse", logo: "clickhouse.svg" },
      { name: "PostgreSQL", logo: "postgresql.svg" },
      { name: "Apache Kafka", logo: "kafka.svg" },
      { name: "AWS EventBridge", logo: "eventbridge.svg" },
      { name: "MongoDB", logo: "mongodb.svg" },
      { name: "Data Warehousing", icon: Warehouse, badgeColor: "#60a5fa" },
      { name: "Database Migration", icon: ArrowLeftRight, badgeColor: "#3b82f6" },
    ],
  },
  {
    id: "analytics-bi",
    title: "Analytics & BI",
    accent: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.34)",
    softBg: "rgba(139, 92, 246, 0.12)",
    border: "rgba(139, 92, 246, 0.38)",
    duration: "32s",
    icon: BarChart3,
    items: [
      { name: "Power BI", logo: "powerbi.svg" },
      { name: "Tableau", logo: "tableau.svg" },
      { name: "Apache Superset", logo: "superset.svg" },
      { name: "Grafana", logo: "grafana.svg" },
      { name: "Metabase", logo: "metabase.svg" },
      { name: "Redash", logo: "redash.svg" },
      { name: "Google BigQuery", logo: "bigquery.svg" },
      { name: "Google Analytics 4", logo: "ga4.svg" },
      { name: "MIS in Reporting", icon: FileSpreadsheet, badgeColor: "#a78bfa" },
    ],
  },
  {
    id: "architecture",
    title: "Data Architecture & Governance",
    accent: "#0ea5e9",
    glow: "rgba(14, 165, 233, 0.34)",
    softBg: "rgba(14, 165, 233, 0.12)",
    border: "rgba(14, 165, 233, 0.36)",
    duration: "36s",
    icon: ShieldCheck,
    items: [
      { name: "Star Schema", icon: Star, badgeColor: "#38bdf8" },
      { name: "Fact & Dimension", icon: Table2, badgeColor: "#0ea5e9" },
      { name: "Data Modeling", icon: Boxes, badgeColor: "#38bdf8" },
      { name: "Role-Based Access Control (RBAC)", icon: Lock, badgeColor: "#0ea5e9" },
      { name: "Data Governance", icon: ShieldCheck, badgeColor: "#38bdf8" },
      { name: "Schema-Fingerprint Hashing", icon: Fingerprint, badgeColor: "#0ea5e9" },
      { name: "Data Monitoring & SLA", icon: Activity, badgeColor: "#38bdf8" },
      { name: "Database Management", icon: ServerCog, badgeColor: "#0ea5e9" },
      { name: "Database Optimization", icon: Zap, badgeColor: "#38bdf8" },
    ],
  },
  {
    id: "portals",
    title: "Marketplaces & Ingestion Portals",
    accent: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.32)",
    softBg: "rgba(245, 158, 11, 0.12)",
    border: "rgba(245, 158, 11, 0.36)",
    duration: "28s",
    icon: ShoppingBag,
    items: [
      { name: "Amazon SP-API", logo: "amazon.svg" },
      { name: "Amazon Vendor Central", logo: "amazon.svg" },
      { name: "Amazon Ads API", logo: "amazon.svg" },
      { name: "Flipkart Seller API", logo: "flipkart.svg" },
      { name: "Myntra", badgeText: "M", badgeColor: "#ff3f6c" },
      { name: "Shopify API", logo: "shopify.svg" },
      { name: "WMS Ingestion", icon: Warehouse, badgeColor: "#fbbf24" },
      { name: "Ajio", badgeText: "A", badgeColor: "#38bdf8" },
    ],
  },
];

function SkillLogo({ item, laneAccent }: { item: SkillItem; laneAccent: string }) {
  if (item.logo) {
    return (
      <span
        className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
        style={{
          background: "rgba(255, 255, 255, 0.06)",
          border: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${LOGO_BASE}/${item.logo}`}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          style={{ width: 15, height: 15, objectFit: "contain" }}
        />
      </span>
    );
  }

  if (item.badgeText) {
    const color = item.badgeColor || laneAccent;
    return (
      <span
        className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 font-bold text-[11px] mono"
        style={{
          background: `${color}20`,
          border: `1px solid ${color}55`,
          color,
        }}
      >
        {item.badgeText}
      </span>
    );
  }

  const Icon = item.icon || Code2;
  const color = item.badgeColor || laneAccent;
  return (
    <span
      className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
      style={{
        background: `${color}1a`,
        border: `1px solid ${color}40`,
        color,
      }}
    >
      <Icon size={13} />
    </span>
  );
}

function SkillPill({ item, lane }: { item: SkillItem; lane: TelemetryLane }) {
  return (
    <span
      className="fo-skill-pill inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap select-none cursor-default"
      style={
        {
          "--lane-accent": lane.accent,
          "--lane-glow": lane.glow,
          background: "rgba(8, 19, 44, 0.78)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          color: "var(--fo-ink)",
        } as React.CSSProperties
      }
    >
      <SkillLogo item={item} laneAccent={lane.accent} />
      <span>{item.name}</span>
    </span>
  );
}

export default function FolioSkills() {
  const [isPaused, setIsPaused] = useState(false);
  const [groupView, setGroupView] = useState(false);

  return (
    <section id="skills" className="py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Telemetry Control Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div
              className="inline-flex items-center gap-2 mono text-[11px] font-semibold tracking-[0.12em] uppercase px-3.5 py-1.5 rounded-full mb-3.5"
              style={{
                background: "rgba(6, 182, 212, 0.10)",
                border: "1px solid rgba(56, 189, 248, 0.30)",
                color: "#38bdf8",
              }}
            >
              <span
                className={`w-2 h-2 rounded-full ${isPaused ? "" : "animate-pulse"}`}
                style={{
                  background: isPaused ? "#f59e0b" : "#38bdf8",
                  boxShadow: isPaused ? "0 0 8px #f59e0b" : "0 0 10px #38bdf8",
                }}
              />
              TELEMETRY STREAMS · HORIZONTAL CONTINUOUS MOTION
            </div>

            <h2 className="text-[32px] sm:text-[40px] font-bold leading-tight">
              Skills &amp; Capabilities
            </h2>
            <div className="fo-underline" />
            <p className="mt-4 text-[15.5px] sm:text-[16px] max-w-2xl fo-body">
              Core technologies, data architectures, and platforms I use to design, build, and operate production data systems.
            </p>
          </div>

          {/* Interactive Controls */}
          <div
            className="flex flex-wrap items-center gap-2.5 p-2 rounded-2xl self-start lg:self-end"
            style={{
              background: "rgba(8, 19, 44, 0.72)",
              border: "1px solid rgba(56, 189, 248, 0.24)",
              backdropFilter: "blur(12px)",
            }}
          >
            {!groupView && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="mono text-[11.5px] font-semibold inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                style={{
                  background: isPaused ? "rgba(56, 189, 248, 0.18)" : "rgba(15, 23, 42, 0.85)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  color: "#e2e8f0",
                }}
              >
                {isPaused ? <Play size={12} className="text-sky-400" /> : <Pause size={12} className="text-sky-400" />}
                {isPaused ? "Resume Stream" : "Pause Stream"}
              </button>
            )}

            <span
              className="mono text-[11.5px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl"
              style={{
                background: "rgba(2, 6, 23, 0.65)",
                border: "1px solid rgba(148, 163, 184, 0.16)",
                color: isPaused || groupView ? "#94a3b8" : "#38bdf8",
              }}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${isPaused || groupView ? "" : "animate-pulse"}`}
                style={{ background: isPaused || groupView ? "#64748b" : "#38bdf8" }}
              />
              {groupView ? "Grouped Bento View" : isPaused ? "Stream Paused" : "Auto-Scroll Active"}
            </span>

            {!groupView && (
              <span className="hidden sm:inline-flex items-center gap-1 mono text-[11px] fo-muted px-2">
                Direction: Right-to-Left <ArrowLeft size={12} className="text-sky-400" />
              </span>
            )}

            <button
              type="button"
              onClick={() => setGroupView((prev) => !prev)}
              className="mono text-[11.5px] font-semibold inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
              style={{
                background: groupView ? "rgba(56, 189, 248, 0.22)" : "rgba(15, 23, 42, 0.85)",
                border: `1px solid ${groupView ? "rgba(56, 189, 248, 0.55)" : "rgba(148, 163, 184, 0.22)"}`,
                color: groupView ? "#ffffff" : "#cbd5e1",
              }}
            >
              {groupView ? <Radio size={12} className="text-sky-400" /> : <LayoutGrid size={12} className="text-sky-400" />}
              {groupView ? "Telemetry View" : "Group by Domain"}
            </button>
          </div>
        </div>

        {/* Telemetry Stream Lanes (Default) OR Grouped Domain Grid */}
        {!groupView ? (
          <div className="mt-10 space-y-4">
            {LANES.map((lane) => {
              const LaneIcon = lane.icon;
              return (
                <div
                  key={lane.id}
                  className="rounded-2xl p-2.5 sm:p-3 flex flex-col md:flex-row md:items-center gap-3 transition-colors"
                  style={{
                    background: "rgba(3, 8, 22, 0.85)",
                    border: `1px solid ${lane.border}`,
                    boxShadow: `0 6px 24px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.04)`,
                  }}
                >
                  {/* Pinned Left Category Anchor */}
                  <div
                    className="md:w-[270px] lg:w-[285px] flex-shrink-0 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2.5"
                    style={{
                      background: `linear-gradient(135deg, ${lane.softBg}, rgba(8, 19, 44, 0.88))`,
                      border: `1px solid ${lane.border}`,
                      boxShadow: `0 0 18px ${lane.glow.replace("0.34", "0.14").replace("0.32", "0.14")}`,
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: lane.softBg,
                          border: `1px solid ${lane.border}`,
                          color: lane.accent,
                        }}
                      >
                        <LaneIcon size={16} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[13.5px] sm:text-[14px] font-bold fo-ink leading-tight truncate">
                          {lane.title}
                        </h3>
                        <span className="mono text-[10.5px] block mt-0.5" style={{ color: lane.accent }}>
                          {lane.items.length} capabilities
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mono text-[11px] font-bold tracking-tighter flex-shrink-0 opacity-80"
                      style={{ color: lane.accent }}
                    >
                      ← ← ←
                    </span>
                  </div>

                  {/* Continuous Right-to-Left Conveyor Track (exact 50% seamless loop) */}
                  <div className="fo-marquee-viewport flex-1 min-w-0 py-1">
                    <div
                      className="fo-marquee-track"
                      style={
                        {
                          "--lane-duration": lane.duration,
                          animationPlayState: isPaused ? "paused" : undefined,
                        } as React.CSSProperties
                      }
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 pr-2.5 sm:pr-3 flex-shrink-0">
                        {lane.items.map((item) => (
                          <SkillPill key={`${lane.id}-a-${item.name}`} item={item} lane={lane} />
                        ))}
                      </div>
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-2.5 sm:gap-3 pr-2.5 sm:pr-3 flex-shrink-0"
                      >
                        {lane.items.map((item) => (
                          <SkillPill key={`${lane.id}-b-${item.name}`} item={item} lane={lane} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LANES.map((lane) => {
              const LaneIcon = lane.icon;
              return (
                <div
                  key={lane.id}
                  className="fo-card p-5 rounded-2xl flex flex-col gap-4"
                  style={{
                    background: "rgba(3, 8, 22, 0.88)",
                    border: `1px solid ${lane.border}`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: lane.softBg, border: `1px solid ${lane.border}`, color: lane.accent }}
                      >
                        <LaneIcon size={16} />
                      </span>
                      <h3 className="text-[15.5px] font-bold fo-ink leading-tight">{lane.title}</h3>
                    </div>
                    <span className="mono text-[11px]" style={{ color: lane.accent }}>
                      {lane.items.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lane.items.map((item) => (
                      <SkillPill key={`${lane.id}-grid-${item.name}`} item={item} lane={lane} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
