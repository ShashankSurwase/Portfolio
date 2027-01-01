"use client";
import React from "react";
import {
  Activity,
  ArrowLeftRight,
  BarChart3,
  Bot,
  Boxes,
  Code2,
  CreditCard,
  Database,
  FileSpreadsheet,
  FileText,
  Fingerprint,
  Lock,
  MailCheck,
  MessageSquare,
  Plug,
  Server,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Sun,
  Table2,
  Terminal,
  Truck,
  Warehouse,
  Webhook,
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
    duration: "32s",
    icon: Code2,
    items: [
      { name: "Python", logo: "python.svg" },
      { name: "SQL", logo: "database.svg" },
      { name: "FastAPI", logo: "fastapi.svg" },
      { name: "REST APIs", icon: Plug, badgeColor: "#22d3ee" },
      { name: "pandas", logo: "pandas.svg" },
      { name: "SQLAlchemy", logo: "sqlalchemy.svg" },
      { name: "ETL Pipelines", icon: Workflow, badgeColor: "#06b6d4" },
      { name: "Selenium", logo: "selenium.svg" },
      { name: "Playwright", logo: "playwright.svg" },
      { name: "Gmail API / IMAP", logo: "gmail.svg" },
      { name: "HTML / Jinja2", logo: "html5.svg" },
      { name: "ReportLab PDF", icon: FileText, badgeColor: "#22d3ee" },
      { name: "Bash / Shell", logo: "bash.svg" },
    ],
  },
  {
    id: "data-cloud",
    title: "Data Engineering, Cloud & Hosting",
    accent: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.34)",
    softBg: "rgba(59, 130, 246, 0.12)",
    border: "rgba(59, 130, 246, 0.38)",
    duration: "42s",
    icon: Database,
    items: [
      { name: "Apache Airflow", logo: "airflow.svg" },
      { name: "AWS", logo: "aws.svg" },
      { name: "Amazon Redshift", logo: "redshift.svg" },
      { name: "AWS Lambda", logo: "awslambda.svg" },
      { name: "AWS S3", logo: "amazons3.svg" },
      { name: "AWS EC2", logo: "awsec2.svg" },
      { name: "AWS IAM", logo: "awsiam.svg" },
      { name: "ClickHouse", logo: "clickhouse.svg" },
      { name: "PostgreSQL", logo: "postgresql.svg" },
      { name: "Google Cloud (GCP)", logo: "googlecloud.svg" },
      { name: "DigitalOcean Hosting", logo: "digitalocean.svg" },
      { name: "Docker", logo: "docker.svg" },
      { name: "Git & GitHub Actions (CI/CD)", logo: "githubactions.svg" },
      { name: "Git Workflow Management", logo: "github.svg" },
      { name: "Linux / systemd", logo: "linux.svg" },
      { name: "Apache Parquet", icon: Table2, badgeColor: "#60a5fa" },
      { name: "SFTP / SSH", icon: Server, badgeColor: "#3b82f6" },
      { name: "Apache Kafka", logo: "kafka.svg" },
      { name: "MongoDB", logo: "mongodb.svg" },
      { name: "Database Migration", icon: ArrowLeftRight, badgeColor: "#60a5fa" },
    ],
  },
  {
    id: "analytics-bi",
    title: "Analytics, BI & Reporting",
    accent: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.34)",
    softBg: "rgba(139, 92, 246, 0.12)",
    border: "rgba(139, 92, 246, 0.38)",
    duration: "34s",
    icon: BarChart3,
    items: [
      { name: "Power BI", logo: "powerbi.svg" },
      { name: "DAX Semantic Layer", icon: Zap, badgeColor: "#facc15" },
      { name: "Apache Superset", logo: "superset.svg" },
      { name: "Grafana", logo: "grafana.svg" },
      { name: "Metabase", logo: "metabase.svg" },
      { name: "Tableau", logo: "tableau.svg" },
      { name: "Google BigQuery", logo: "bigquery.svg" },
      { name: "Google Analytics 4", logo: "ga4.svg" },
      { name: "Google Sheets", logo: "googlesheets.svg" },
      { name: "Google Drive", logo: "googledrive.svg" },
      { name: "Slack API Alerts", logo: "slack.svg" },
      { name: "Automated Email MIS", icon: MailCheck, badgeColor: "#a78bfa" },
      { name: "scikit-learn", logo: "scikitlearn.svg" },
      { name: "Window Functions", icon: FileSpreadsheet, badgeColor: "#c084fc" },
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
      { name: "Data Quality & Anomaly Detection (3σ)", icon: Activity, badgeColor: "#38bdf8" },
      { name: "Data Monitoring & SLA", icon: ServerCog, badgeColor: "#0ea5e9" },
      { name: "Database Optimization", icon: Zap, badgeColor: "#38bdf8" },
      { name: "Jira", logo: "jira.svg" },
    ],
  },
  {
    id: "ai-automation",
    title: "AI CLIs, Prompt Eng. & Automation",
    accent: "#10b981",
    glow: "rgba(16, 185, 129, 0.34)",
    softBg: "rgba(16, 185, 129, 0.12)",
    border: "rgba(16, 185, 129, 0.38)",
    duration: "31s",
    icon: Bot,
    items: [
      { name: "Claude AI CLI", logo: "claude.svg" },
      { name: "Gemini CLI", logo: "gemini.svg" },
      { name: "OpenAI CLI", logo: "openai.svg" },
      { name: "Prompt Engineering", icon: Sparkles, badgeColor: "#34d399" },
      { name: "AI Daily Work Automation", icon: Terminal, badgeColor: "#10b981" },
      { name: "AI Workflow Design & Implementation", icon: Workflow, badgeColor: "#34d399" },
      { name: "AI-Assisted Vibe Coding", icon: Code2, badgeColor: "#10b981" },
      { name: "Automated Monitoring & Alerting", icon: Activity, badgeColor: "#34d399" },
      { name: "Mistral OCR", logo: "mistral.svg" },
      { name: "Pixtral-12B (Vision-LLM)", logo: "mistral.svg" },
      { name: "Edge Vision-AI (OpenCV)", logo: "opencv.svg" },
      { name: "Streamlit", logo: "streamlit.svg" },
    ],
  },
  {
    id: "portals",
    title: "30+ Portals, WMS & IoT Integrations",
    accent: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.32)",
    softBg: "rgba(245, 158, 11, 0.12)",
    border: "rgba(245, 158, 11, 0.36)",
    duration: "52s",
    icon: ShoppingBag,
    items: [
      { name: "Amazon SP-API", logo: "amazon.svg" },
      { name: "Amazon Vendor Central", logo: "amazon.svg" },
      { name: "Amazon Ads API", logo: "amazon.svg" },
      { name: "Flipkart Seller & FBF", logo: "flipkart.svg" },
      { name: "Myntra (PPMP / SJIT)", badgeText: "M", badgeColor: "#ff3f6c" },
      { name: "Ajio / Azorte / Tira", badgeText: "A", badgeColor: "#38bdf8" },
      { name: "Nykaa", badgeText: "NY", badgeColor: "#fc2779" },
      { name: "Noon (UAE)", badgeText: "N", badgeColor: "#facc15" },
      { name: "FirstCry", badgeText: "FC", badgeColor: "#f97316" },
      { name: "Snapdeal", badgeText: "SD", badgeColor: "#ef4444" },
      { name: "CRED / MensXP", badgeText: "CR", badgeColor: "#e2e8f0" },
      { name: "Blinkit", badgeText: "BL", badgeColor: "#f8cb46" },
      { name: "Swiggy Instamart", logo: "swiggy.svg" },
      { name: "Zepto", badgeText: "Z", badgeColor: "#a855f7" },
      { name: "Shopify API", logo: "shopify.svg" },
      { name: "WooCommerce (MySQL)", logo: "woocommerce.svg" },
      { name: "BetterCommerce (SFTP)", badgeText: "BC", badgeColor: "#818cf8" },
      { name: "Meta Ads", logo: "meta.svg" },
      { name: "Google Ads", logo: "googleads.svg" },
      { name: "AppsFlyer", badgeText: "AF", badgeColor: "#22c55e" },
      { name: "Paytm / BillDesk", logo: "paytm.svg" },
      { name: "Increff WMS", icon: Warehouse, badgeColor: "#38bdf8" },
      { name: "Unicommerce OMS", icon: Boxes, badgeColor: "#60a5fa" },
      { name: "ClickPost Logistics", icon: Truck, badgeColor: "#fbbf24" },
      { name: "eShopAid Retail POS", icon: Store, badgeColor: "#34d399" },
      { name: "ChannelKonnect GT DMS", icon: CreditCard, badgeColor: "#f59e0b" },
      { name: "Zoho ERP", logo: "zoho.svg" },
      { name: "SAP ERP", logo: "sap.svg" },
      { name: "Zendesk / OneDirect / Kapture", logo: "zendesk.svg" },
      { name: "Limechat / WhatsApp Hooks", icon: Webhook, badgeColor: "#22c55e" },
      { name: "Canvas LMS API", icon: MessageSquare, badgeColor: "#ef4444" },
      { name: "ClassPro (Selenium + IMAP)", icon: Terminal, badgeColor: "#a78bfa" },
      { name: "Solar SFTP / Dataloggers", icon: Sun, badgeColor: "#fbbf24" },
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
        className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 font-bold text-[10.5px] mono"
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
  return (
    <section id="skills" className="py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <div
            className="inline-flex items-center gap-2 mono text-[11px] font-semibold tracking-[0.12em] uppercase px-3.5 py-1.5 rounded-full mb-3.5"
            style={{
              background: "rgba(6, 182, 212, 0.10)",
              border: "1px solid rgba(56, 189, 248, 0.30)",
              color: "#38bdf8",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{
                background: "#38bdf8",
                boxShadow: "0 0 10px #38bdf8",
              }}
            />
            TELEMETRY STREAMS · CONTINUOUS RIGHT-TO-LEFT MOTION
          </div>

          <h2 className="text-[32px] sm:text-[40px] font-bold leading-tight">
            Skills &amp; Capabilities
          </h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-4 text-[15.5px] sm:text-[16px] max-w-2xl mx-auto fo-body">
            Core technologies, AI CLI workflows, cloud hosting, data architectures, and 30+ automated portals I use to design, build, and operate production systems.
          </p>
        </div>

        {/* Continuous Right-to-Left Telemetry Conveyor Lanes */}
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
                {/* Pinned Left Category Anchor — full unwrapped title */}
                <div
                  className="md:w-[295px] lg:w-[320px] flex-shrink-0 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2.5"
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
                    <div>
                      <h3 className="text-[13.5px] sm:text-[14px] font-bold fo-ink leading-snug">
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
                    style={{ "--lane-duration": lane.duration } as React.CSSProperties}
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
      </div>
    </section>
  );
}
