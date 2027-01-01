"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight, X, Briefcase, Sparkles, CheckCircle2 } from "lucide-react";

const BASE = "/Portfolio";

interface RoleBreakdown {
  title: string;
  period: string;
  focus: string;
  points: string[];
}

interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  organization: string;
  location: string;
  logo: string;
  logoBg?: string;
  logoRoundedFull?: boolean;
  accent: "cyan" | "blue" | "violet" | "emerald";
  featured?: boolean;
  eraLabel?: string;
  cardSummary?: string;
  badge: string;
  highlights: string[];
  roles?: RoleBreakdown[];
}

const MILESTONES: TimelineMilestone[] = [
  {
    id: "be",
    year: "2015 – 2019",
    title: "B.E. Electronics Engineering",
    organization: "MIT Academy of Engineering (SPPU)",
    location: "Pune, India",
    logo: `${BASE}/mit_academy_of_engineering_logo.jpeg`,
    logoBg: "#ffffff",
    accent: "cyan",
    badge: "Engineering & Campus Leadership",
    highlights: [
      "Bachelor of Engineering in Electronics Engineering from MIT Academy of Engineering (Alandi), Savitribai Phule Pune University.",
      "Completed final-year engineering project alongside electives in AI & Machine Learning and Renewable Energy Systems.",
      "Department Vice President (3rd Year) and Department Treasurer (4th Year).",
      "Active NSS (National Service Scheme) member in 3rd & 4th year.",
      "Planned and led college-level event management — handling student gatherings, team building, coordination, and end-to-end execution.",
    ],
  },
  {
    id: "pgdbda",
    year: "2020 – 2021",
    title: "PG-DBDA (Big Data Analytics)",
    organization: "C-DAC ACTS / KNOW-IT",
    location: "Pune, India",
    logo: `${BASE}/cdaclogo.jpeg`,
    logoBg: "#000000",
    logoRoundedFull: true,
    accent: "blue",
    badge: "Big Data Analytics Specialization",
    highlights: [
      "Post Graduate Diploma in Big Data Analytics (Feb 2020 – Jan 2021) — transitioned from Electronics into Data Engineering.",
      "Core specialization in Data Collection & DBMS, Practical Machine Learning, Linux & Cloud Computing, and Python & Advanced Analytics.",
      "Completed full-stack big data capstone project work.",
    ],
  },
  {
    id: "delphi",
    year: "Jun 2021 – Jul 2026",
    title: "Data Analyst → Senior Data Analyst & Engineer",
    organization: "Delphi Analytics (SDSM Analytics Pvt. Ltd.)",
    location: "Nagpur, India",
    logo: `${BASE}/delphi-logo.jpg`,
    logoBg: "#ffffff",
    accent: "violet",
    featured: true,
    eraLabel: "CAREER START · 5 YEARS",
    cardSummary: "Data Analyst → Data Analyst I → Data Analyst II → Senior Data Analyst → Senior Data Analyst & Engineer",
    badge: "5 Years · Production Scale Across 3 Domains",
    highlights: [
      "Grew across 5 roles over 5 years in Nagpur — from foundational Selenium scraping and SQL automation to owning multi-client production data platforms across Solar EMS (245 plants), E-Commerce (131 DAGs, $1.05M recovered), and EdTech.",
    ],
    roles: [
      {
        title: "Senior Data Analyst & Engineer",
        period: "Oct 2024 – Jul 2026",
        focus: "Solar EMS & Multi-Client Data Platforms",
        points: [
          "Owned the cloud Energy Management System end-to-end for a utility-scale solar producer — 245 plants monitored in real time to the IEC 61724 standard.",
          "Re-architected serverless IoT ingestion (SFTP → S3 → Lambda → Redshift): cut Lambda invocations 864k → 8.6k/month (−99%) and eliminated Redshift connection-limit failures.",
          "Rebuilt the KPI engine — Performance Ratio was silently 6–17× wrong across 13 dashboards — to within ±2% of IEC 61724, and added a real-time alarm engine cutting fault detection from T+1 day to ≤10 minutes.",
          "Automated Daily Generation Reports and tariff-based invoicing (95+ hrs/month saved); optimised databases and Airflow DAGs to cut infrastructure cost 20–30%.",
          "Owned client requirements and delivery end-to-end across solar, e-commerce and edtech (Jira / Bitrix24).",
        ],
      },
      {
        title: "Senior Data Analyst",
        period: "Mid 2024 – Late 2024",
        focus: "Leadership & Cost Optimization",
        points: [
          "Led multi-client analytics delivery across Ecommerce (D2C Apparel Brand, Korean Beauty Brand, FMCG Wholesale Distributor), EdTech, and Renewable Energy.",
          "Engineered ASIN revenue reconciliation ($1.05M recovered) and ClickHouse DWH design (30+ tables).",
          "Accelerated project timelines by 30% using Jira and Bitrix24 Agile project tracking.",
          "Optimised databases and Airflow DAGs, reducing cloud costs by 20–30%.",
          "Owned client relationships and technical discovery visits, ensuring clear communication and project alignment.",
        ],
      },
      {
        title: "Data Analyst II",
        period: "Jun 2023 – Sep 2024",
        focus: "EdTech & Student Analytics",
        points: [
          "Built 70+ Python ETL pipelines across 7 EdTech source systems into PostgreSQL (47 views) and ClickHouse (16 tables).",
          "Automated SQL OMR scoring engine for 5,000+ students, ReportLab SWOT PDF generator, and 3-source IoT attendance reconciliation.",
          "Implemented alerting systems and customised PDF reports, cutting operational time by 80%.",
          "Developed a question bank that streamlined question creation, Bloom's taxonomy, and topic tagging.",
          "Optimised marketing dashboards, saving 20% of budget through real-time reporting and alerts.",
        ],
      },
      {
        title: "Data Analyst I",
        period: "Jun 2022 – May 2023",
        focus: "BI & Cloud Data Integration",
        points: [
          "Automated GA4 clickstream from BigQuery into PostgreSQL cloud data integration pipelines, cutting costs by 50%.",
          "Built SQL ETL for sales, marketing and inventory reports — delivering 11 packaged daily MIS reports to executive teams.",
          "Developed real-time dashboards in Apache Superset, reducing team dependency and supporting business growth.",
          "Contributed to front-end development and webhook integration for seamless analytics access.",
        ],
      },
      {
        title: "Data Analyst",
        period: "Jun 2021 – May 2022",
        focus: "Foundational Automation & Scraping",
        points: [
          "Engineered headless Selenium web scraping routines for 20+ non-API seller portals (Amazon, Flipkart, Myntra), reducing manual effort by 90%.",
          "Automated report generation with cron and Apache Airflow, ensuring real-time data sync at 100% accuracy.",
          "Hosted and monitored databases on Docker containerised cloud hosting, cutting deployment time to ~10 minutes.",
          "Maintained relational database schemas and automated Python data validation scripts.",
        ],
      },
    ],
  },
  {
    id: "freelance",
    year: "Aug 2026 – Present",
    title: "Data & Analytics Consultant (Freelance)",
    organization: "Patil's Classes & Group of Classes",
    location: "Nagpur, India",
    logo: `${BASE}/patilclasseslogo.jpg`,
    logoBg: "#ffffff",
    accent: "emerald",
    featured: true,
    eraLabel: "CURRENT · FREELANCE CONSULTING",
    cardSummary:
      "In-house Admissions CRM (telecalling, acquisition & marketing tracking), multi-branch central data flow, process automation, team building & AI workflows",
    badge: "In-House CRM · Multi-Branch Automation & AI",
    highlights: [
      "Working independently as a Data & Analytics Consultant for Patil's Classes and their group of classes & branches across Nagpur.",
      "Designed and built an in-house Admissions CRM system for the marketing team — tracking admission enquiries end-to-end, supporting in-house and out-house targeting, live monitoring, and individual targeting for telecalling and student acquisition.",
      "Unified multi-location class branches into one centralized data flow and coordination system across the entire organization.",
      "Solved internal process automation bottlenecks by setting up their in-house analytics stack, automated reporting creation, and executive dashboards.",
      "Built and guided the in-house data & analytics team while integrating modern AI workflows to accelerate operations and reporting.",
    ],
  },
];

// Column center X positions for a 4-column grid on a 1200-unit wide SVG band (centers at 12.5%, 37.5%, 62.5%, 87.5%)
const NODE_ANCHORS = [
  { id: "be", x: 150, y: 42, dir: "up" as const },
  { id: "pgdbda", x: 450, y: 58, dir: "down" as const },
  { id: "delphi", x: 750, y: 40, dir: "up" as const },
  { id: "freelance", x: 1050, y: 54, dir: "down" as const },
];

const ACCENT_STYLES: Record<
  TimelineMilestone["accent"],
  { border: string; hoverBorder: string; glow: string; hoverBg: string; dot: string; year: string }
> = {
  cyan: {
    border: "rgba(56, 189, 248, 0.35)",
    hoverBorder: "rgba(56, 189, 248, 0.90)",
    glow: "0 0 28px rgba(56, 189, 248, 0.30)",
    hoverBg: "linear-gradient(155deg, rgba(14, 165, 233, 0.24), rgba(8, 19, 44, 0.94))",
    dot: "#38bdf8",
    year: "#38bdf8",
  },
  blue: {
    border: "rgba(59, 130, 246, 0.38)",
    hoverBorder: "rgba(96, 165, 250, 0.92)",
    glow: "0 0 28px rgba(59, 130, 246, 0.30)",
    hoverBg: "linear-gradient(155deg, rgba(37, 99, 235, 0.25), rgba(8, 19, 44, 0.94))",
    dot: "#60a5fa",
    year: "#60a5fa",
  },
  violet: {
    border: "rgba(139, 92, 246, 0.62)",
    hoverBorder: "rgba(167, 139, 250, 0.98)",
    glow: "0 0 36px rgba(139, 92, 246, 0.38)",
    hoverBg: "linear-gradient(155deg, rgba(139, 92, 246, 0.32), rgba(17, 24, 62, 0.95))",
    dot: "#a78bfa",
    year: "#c4b5fd",
  },
  emerald: {
    border: "rgba(52, 211, 153, 0.58)",
    hoverBorder: "rgba(52, 211, 153, 0.98)",
    glow: "0 0 34px rgba(16, 185, 129, 0.34)",
    hoverBg: "linear-gradient(155deg, rgba(16, 185, 129, 0.26), rgba(8, 28, 44, 0.95))",
    dot: "#34d399",
    year: "#34d399",
  },
};

function MilestoneCard({
  m,
  isHovered,
  onHover,
  onSelect,
}: {
  m: TimelineMilestone;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (m: TimelineMilestone) => void;
}) {
  const st = ACCENT_STYLES[m.accent];
  const baseBg = m.featured
    ? m.accent === "violet"
      ? "linear-gradient(160deg, rgba(30, 27, 75, 0.88), rgba(10, 22, 52, 0.90))"
      : "linear-gradient(160deg, rgba(6, 48, 52, 0.82), rgba(10, 22, 52, 0.90))"
    : "var(--fo-card)";

  return (
    <button
      type="button"
      onClick={() => onSelect(m)}
      onMouseEnter={() => onHover(m.id)}
      onMouseLeave={() => onHover(null)}
      className={`w-full text-left fo-card rounded-2xl cursor-pointer group transition-all duration-300 ${
        m.featured ? "p-4 sm:p-5" : "p-4"
      } ${isHovered ? "-translate-y-1" : ""}`}
      style={{
        borderWidth: m.featured ? "1.5px" : "1px",
        borderColor: isHovered ? st.hoverBorder : st.border,
        boxShadow: isHovered ? st.glow : m.featured ? "0 0 24px rgba(56, 189, 248, 0.16)" : undefined,
        background: isHovered ? st.hoverBg : baseBg,
      }}
    >
      {m.eraLabel && (
        <div
          className="inline-flex items-center gap-1.5 mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2.5"
          style={{
            background: m.accent === "violet" ? "rgba(139, 92, 246, 0.22)" : "rgba(16, 185, 129, 0.18)",
            color: st.year,
            border: `1px solid ${st.border}`,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: st.dot }} />
          {m.eraLabel}
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={m.logo}
          alt={m.organization}
          width={m.featured ? 48 : 42}
          height={m.featured ? 48 : 42}
          className={`${m.logoRoundedFull ? "rounded-full" : "rounded-xl"} flex-shrink-0`}
          style={{
            width: m.featured ? 48 : 42,
            height: m.featured ? 48 : 42,
            objectFit: "contain",
            background: m.logoBg || "transparent",
            padding: m.logoBg === "#ffffff" ? 4 : 0,
            border: `1px solid ${st.border}`,
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="mono text-[11px] font-bold tracking-wide" style={{ color: st.year }}>
            {m.year}
          </div>
          <h3
            className={`font-bold fo-ink leading-snug mt-0.5 transition-colors ${
              m.featured ? "text-[15px] sm:text-[16px]" : "text-[14px]"
            }`}
          >
            {m.title}
          </h3>
        </div>
      </div>

      {m.cardSummary && (
        <p className="mt-2.5 text-[12px] leading-snug fo-body">{m.cardSummary}</p>
      )}

      <div className="mt-3 pt-2.5 space-y-1" style={{ borderTop: "1px solid rgba(148, 163, 184, 0.16)" }}>
        <p className="text-[12.5px] font-semibold fo-ink truncate">{m.organization}</p>
        <div className="flex items-center justify-between gap-2 text-[11.5px] fo-muted">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin size={12} style={{ color: st.year }} className="flex-shrink-0" />
            <span className="truncate">{m.location}</span>
          </span>
          <span
            className="mono text-[11px] font-semibold flex-shrink-0 group-hover:translate-x-0.5 transition-transform"
            style={{ color: st.year }}
          >
            Details →
          </span>
        </div>
      </div>
    </button>
  );
}

export default function FolioJourney() {
  const [selected, setSelected] = useState<TimelineMilestone | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openRole, setOpenRole] = useState(0);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleOpen = (m: TimelineMilestone) => {
    setOpenRole(0);
    setSelected(m);
  };

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="fo-kicker mb-2">Career Progression &amp; Journey · 2015 – Present</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Work Experience &amp; Journey</h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-3.5 text-[15.5px] fo-muted max-w-3xl mx-auto">
            From Engineering &amp; C-DAC PG-DBDA through 5 years at Delphi Analytics (Data Analyst → Senior Data Analyst &amp; Engineer) to Data &amp; Analytics Consulting for Patil&apos;s Classes &amp; Group.
          </p>
        </div>

        {/* DESKTOP (lg+): Self-Fitting 4-Column Pipeline (zero clipping or overflow) */}
        <div className="hidden lg:block mt-10 fo-card p-6 xl:p-7 rounded-2xl">
          <div className="flex items-center justify-end mb-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-bold text-white transition-all hover:scale-[1.03]"
              style={{
                background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
                boxShadow: "0 0 20px rgba(56, 189, 248, 0.35)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
              Immediate Joiner · Let&apos;s Connect <ArrowRight size={13} />
            </a>
          </div>

          {/* Row 1: Top Milestone Cards (Col 1: B.E. Electronics, Col 3: Delphi Analytics) */}
          <div className="grid grid-cols-4 gap-5 items-end">
            <div>
              <MilestoneCard
                m={MILESTONES[0]}
                isHovered={hoveredId === MILESTONES[0].id}
                onHover={setHoveredId}
                onSelect={handleOpen}
              />
            </div>
            <div aria-hidden="true" />
            <div>
              <MilestoneCard
                m={MILESTONES[2]}
                isHovered={hoveredId === MILESTONES[2].id}
                onHover={setHoveredId}
                onSelect={handleOpen}
              />
            </div>
            <div aria-hidden="true" />
          </div>

          {/* Row 2: Centered Animated Curved SVG Pipeline Band */}
          <div className="relative w-full h-24 my-1">
            <svg
              viewBox="0 0 1200 96"
              preserveAspectRatio="none"
              className="w-full h-full pointer-events-none block"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                  <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.85" />
                  <stop offset="65%" stopColor="#a855f7" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.95" />
                </linearGradient>
                <filter id="glowPacket" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                id="careerTrack"
                d="M 12 44 C 70 40, 105 42, 150 42 C 260 42, 340 62, 450 58 C 560 54, 640 36, 750 40 C 860 44, 940 58, 1050 54 L 1184 48"
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M 12 44 C 70 40, 105 42, 150 42 C 260 42, 340 62, 450 58 C 560 54, 640 36, 750 40 C 860 44, 940 58, 1050 54 L 1184 48"
                fill="none"
                stroke="url(#pipeGrad)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M 12 44 C 70 40, 105 42, 150 42 C 260 42, 340 62, 450 58 C 560 54, 640 36, 750 40 C 860 44, 940 58, 1050 54 L 1184 48"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="2.6"
                strokeDasharray="14 26"
                strokeLinecap="round"
              >
                <animate attributeName="stroke-dashoffset" from="160" to="0" dur="3.2s" repeatCount="indefinite" />
              </path>

              {[0, 1.5, 3.0].map((delay, pIdx) => (
                <g key={pIdx} filter="url(#glowPacket)">
                  <circle r={pIdx === 0 ? "6" : "4.5"} fill={pIdx === 2 ? "#34d399" : "#38bdf8"} opacity="0.9">
                    <animateMotion dur="4.5s" begin={`${delay}s`} repeatCount="indefinite">
                      <mpath href="#careerTrack" />
                    </animateMotion>
                  </circle>
                  <circle r="2.2" fill="#ffffff">
                    <animateMotion dur="4.5s" begin={`${delay}s`} repeatCount="indefinite">
                      <mpath href="#careerTrack" />
                    </animateMotion>
                  </circle>
                </g>
              ))}

              {MILESTONES.map((m, idx) => {
                const anchor = NODE_ANCHORS[idx];
                const st = ACCENT_STYLES[m.accent];
                const isActive = hoveredId === m.id;
                const y2 = anchor.dir === "up" ? 0 : 96;
                return (
                  <g key={m.id}>
                    <line
                      x1={anchor.x}
                      y1={anchor.y}
                      x2={anchor.x}
                      y2={y2}
                      stroke={st.dot}
                      strokeOpacity={isActive ? "1" : "0.65"}
                      strokeWidth={isActive ? "2.8" : "2"}
                    />
                    <circle
                      cx={anchor.x}
                      cy={anchor.y}
                      r={isActive ? "18" : "12"}
                      fill="none"
                      stroke={st.dot}
                      strokeOpacity={isActive ? "0.9" : "0.35"}
                    >
                      <animate attributeName="r" values="8;18;8" dur={`${2.2 + idx * 0.2}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.75;0.12;0.75" dur={`${2.2 + idx * 0.2}s`} repeatCount="indefinite" />
                    </circle>
                    <circle
                      cx={anchor.x}
                      cy={anchor.y}
                      r={isActive ? "8.5" : m.featured ? "7.5" : "6.5"}
                      fill={isActive ? st.dot : "#020617"}
                      stroke={st.dot}
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}

              <circle cx="1184" cy="48" r="10" fill="none" stroke="#34d399" strokeWidth="2">
                <animate attributeName="r" values="6;20" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="1184" cy="48" r="4.5" fill="#34d399" />
            </svg>
          </div>

          {/* Row 3: Bottom Milestone Cards (Col 2: PG-DBDA, Col 4: Patil's Classes & Group) */}
          <div className="grid grid-cols-4 gap-5 items-start">
            <div aria-hidden="true" />
            <div>
              <MilestoneCard
                m={MILESTONES[1]}
                isHovered={hoveredId === MILESTONES[1].id}
                onHover={setHoveredId}
                onSelect={handleOpen}
              />
            </div>
            <div aria-hidden="true" />
            <div>
              <MilestoneCard
                m={MILESTONES[3]}
                isHovered={hoveredId === MILESTONES[3].id}
                onHover={setHoveredId}
                onSelect={handleOpen}
              />
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET (<lg): Vertical Running Pipeline */}
        <div className="lg:hidden mt-8 relative pl-6 space-y-4">
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-0.5"
            style={{ background: "linear-gradient(to bottom, #38bdf8, #8b5cf6, #34d399)" }}
          />
          {MILESTONES.map((m) => {
            const st = ACCENT_STYLES[m.accent];
            return (
              <div key={m.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[21px] top-6 w-3.5 h-3.5 rounded-full"
                  style={{
                    background: "#020617",
                    border: `2.5px solid ${st.dot}`,
                    boxShadow: `0 0 10px ${st.dot}`,
                  }}
                />
                <MilestoneCard
                  m={m}
                  isHovered={hoveredId === m.id}
                  onHover={setHoveredId}
                  onSelect={handleOpen}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Milestone Popup Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
            style={{ background: "rgba(2, 6, 23, 0.78)", backdropFilter: "blur(6px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 36, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="folio w-full sm:max-w-3xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl fo-card"
              style={{ borderColor: ACCENT_STYLES[selected.accent].border }}
            >
              {/* Modal Header */}
              <div
                className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5"
                style={{
                  background: "rgba(8, 19, 44, 0.94)",
                  backdropFilter: "blur(14px)",
                  borderBottom: "1px solid var(--fo-border)",
                }}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selected.logo}
                    alt={selected.organization}
                    width={54}
                    height={54}
                    className={`${selected.logoRoundedFull ? "rounded-full" : "rounded-xl"} flex-shrink-0`}
                    style={{
                      width: 54,
                      height: 54,
                      objectFit: "contain",
                      background: selected.logoBg || "transparent",
                      padding: selected.logoBg === "#ffffff" ? 4 : 0,
                      border: "1px solid var(--fo-border)",
                    }}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mono text-[12px] font-bold" style={{ color: ACCENT_STYLES[selected.accent].year }}>
                        {selected.year}
                      </span>
                      <span className="fo-tag !text-[11px]">{selected.badge}</span>
                    </div>
                    <h3 className="text-[20px] sm:text-[23px] font-bold fo-ink leading-tight mt-1">
                      {selected.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] fo-muted">
                      <span className="font-medium fo-body">{selected.organization}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} style={{ color: ACCENT_STYLES[selected.accent].year }} />
                        {selected.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setSelected(null)}
                  className="fo-btn-light !p-2.5 !rounded-full flex-shrink-0 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-6 py-6 space-y-6">
                <div>
                  <div className="fo-kicker mb-2.5 flex items-center gap-1.5">
                    <Sparkles size={13} /> Key Details &amp; Highlights
                  </div>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed fo-body">
                        <CheckCircle2 size={16} className="text-sky-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Year-by-year Delphi Analytics breakdown inside popup */}
                {selected.roles && (
                  <div>
                    <div className="fo-kicker mb-3 flex items-center gap-1.5">
                      <Briefcase size={13} /> Year-by-Year Progression (5 Roles · Jun 2021 – Jul 2026)
                    </div>
                    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--fo-border)" }}>
                      {selected.roles.map((r, rIdx) => {
                        const isRoleOpen = openRole === rIdx;
                        return (
                          <div key={r.title} style={{ borderTop: rIdx === 0 ? "none" : "1px solid var(--fo-border)" }}>
                            <button
                              type="button"
                              onClick={() => setOpenRole(isRoleOpen ? -1 : rIdx)}
                              className="w-full flex items-center justify-between gap-3 text-left px-4 py-3.5 cursor-pointer transition-colors"
                              style={{ background: isRoleOpen ? "var(--fo-accent-soft)" : "rgba(8, 19, 44, 0.45)" }}
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                                  <span className="text-[14.5px] font-bold fo-ink">{r.title}</span>
                                  <span className="mono text-[11.5px] font-semibold" style={{ color: "var(--fo-accent)" }}>
                                    {r.period}
                                  </span>
                                </div>
                                <span className="fo-tag !text-[10.5px] mt-1 inline-flex">{r.focus}</span>
                              </div>
                              <span className="mono text-[12px] fo-muted flex-shrink-0">
                                {isRoleOpen ? "−" : "+"}
                              </span>
                            </button>
                            {isRoleOpen && (
                              <div className="px-4 pb-4 pt-2" style={{ background: "rgba(2, 6, 23, 0.35)" }}>
                                <ul className="space-y-2">
                                  {r.points.map((pt) => (
                                    <li key={pt} className="flex gap-2.5 text-[13.5px] leading-relaxed fo-body">
                                      <span className="mt-[8px] w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--fo-accent)" }} />
                                      <span>{pt}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-3 flex items-center justify-between gap-3" style={{ borderTop: "1px solid var(--fo-border)" }}>
                  <a href="#contact" onClick={() => setSelected(null)} className="fo-btn !py-2 !px-4 !text-[13px] !rounded-full">
                    Let&apos;s Connect <ArrowRight size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="fo-btn-light !py-2 !px-4 !text-[13px] !rounded-full cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
