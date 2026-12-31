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
    id: "ssc",
    year: "2009 – 2011",
    title: "SSC (10th)",
    organization: "Maharashtra State Board",
    location: "Latur, India",
    logo: `${BASE}/logos/edu/school-ssc.svg`,
    accent: "cyan",
    badge: "School Foundations & NCC Discipline",
    highlights: [
      "Completed SSC (10th) under Maharashtra State Board (Latur Divisional Board).",
      "Strong grounding in Mathematics, Science & Technology, and Social Sciences.",
      "NCC (9th & 10th): Served as Company Havildar Major (CHM), building early discipline, command, and team coordination.",
    ],
  },
  {
    id: "hsc",
    year: "2011 – 2013",
    title: "HSC (12th Science)",
    organization: "Maharashtra State Board",
    location: "Latur, India",
    logo: `${BASE}/logos/edu/hsc-science.svg`,
    accent: "blue",
    badge: "Higher Secondary · Science Stream",
    highlights: [
      "Completed HSC (12th Science) under Maharashtra State Board (Latur Divisional Board).",
      "Built core foundation in Physics, Mathematics, and Statistics before stepping into engineering.",
    ],
  },
  {
    id: "be",
    year: "2015 – 2019",
    title: "B.E. Electronics Engineering",
    organization: "MIT Academy of Engineering (SPPU)",
    location: "Pune, India",
    logo: `${BASE}/logos/edu/mit-aoe.svg`,
    accent: "cyan",
    badge: "Engineering & Campus Leadership",
    highlights: [
      "Bachelor of Engineering in Electronics Engineering from MIT Academy of Engineering (Alandi), Savitribai Phule Pune University.",
      "Completed major final-year engineering project alongside electives in AI & Machine Learning and Renewable Energy Systems.",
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
    logo: `${BASE}/logos/edu/cdac-pune.svg`,
    accent: "violet",
    badge: "Big Data Analytics Specialization",
    highlights: [
      "Post Graduate Diploma in Big Data Analytics (Feb 2020 – Jan 2021) — pivoted from Electronics into Data Engineering.",
      "Core specialization in Data Collection & DBMS, Practical Machine Learning, Linux & Cloud Computing, and Python & Advanced Analytics.",
      "Completed full-stack big data capstone project work.",
    ],
  },
  {
    id: "delphi",
    year: "Jun 2021 – Jul 2026",
    title: "Data Analyst → Senior Data Engineer",
    organization: "Delphi Analytics (SDSM Analytics Pvt. Ltd.)",
    location: "Nagpur, India",
    logo: `${BASE}/delphi-logo.jpg`,
    logoBg: "#ffffff",
    accent: "violet",
    featured: true,
    eraLabel: "CAREER START · 5 YEARS",
    cardSummary: "5-role progression across Solar EMS (245 plants), E-Commerce (131 DAGs, $1.05M) & EdTech",
    badge: "5 Years · Production Scale Across 3 Domains",
    highlights: [
      "Grew across 5 roles over 5 years in Nagpur — from foundational Selenium scraping and SQL automation to owning multi-client production data platforms.",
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
    title: "Freelance Data & Automation Consultant",
    organization: "EdTech Industry",
    location: "Nagpur, India",
    logo: `${BASE}/logos/edu/edtech-consult.svg`,
    accent: "emerald",
    featured: true,
    eraLabel: "CURRENT · CONSULTING",
    cardSummary: "Process automation, in-house analytics setup, team building, reporting & AI workflows",
    badge: "Current Consulting · In-House Setup & AI Workflows",
    highlights: [
      "Consulting independently for an EdTech organization in Nagpur to modernize academic and operational data workflows.",
      "Setting up their in-house analytics infrastructure from scratch — eliminating manual spreadsheet dependencies and standardizing source-to-warehouse pipelines.",
      "Building and guiding the in-house data & analytics team: structuring workflows, mentoring engineers/analysts, and establishing documentation and QA practices.",
      "Automating end-to-end process pipelines, daily/weekly reporting suites, and executive BI dashboards.",
      "Integrating modern AI tools and automated workflows to accelerate data processing, report creation, and daily decision-making.",
    ],
  },
];

// Full-width layout positions on a 1400x470 SVG canvas (stretched left-to-right; career eras highlighted & wider)
const DESKTOP_POSITIONS = [
  { cardX: "0.5%", cardY: "6%", width: "13.5%", nodeX: 102, nodeY: 232, stemH: 52, dir: "up" as const },
  { cardX: "14.5%", cardY: "61%", width: "13.5%", nodeX: 298, nodeY: 248, stemH: 38, dir: "down" as const },
  { cardX: "28.5%", cardY: "5%", width: "14.5%", nodeX: 500, nodeY: 220, stemH: 44, dir: "up" as const },
  { cardX: "43.5%", cardY: "61%", width: "14%", nodeX: 707, nodeY: 252, stemH: 34, dir: "down" as const },
  { cardX: "58.5%", cardY: "3%", width: "21%", nodeX: 966, nodeY: 228, stemH: 26, dir: "up" as const },
  { cardX: "80.5%", cardY: "54%", width: "19%", nodeX: 1260, nodeY: 234, stemH: 24, dir: "down" as const },
];

const CAREER_PROGRESSION_STEPS = [
  { label: "Data Analyst", period: "2021–22", milestoneId: "delphi", roleIndex: 4 },
  { label: "Data Analyst I", period: "2022–23", milestoneId: "delphi", roleIndex: 3 },
  { label: "Data Analyst II", period: "2023–24", milestoneId: "delphi", roleIndex: 2 },
  { label: "Senior Data Analyst", period: "2024", milestoneId: "delphi", roleIndex: 1 },
  { label: "Senior Data Analyst & Engineer", period: "2024–26", milestoneId: "delphi", roleIndex: 0 },
  { label: "Freelance Consultant (EdTech)", period: "Aug 2026+", milestoneId: "freelance", roleIndex: 0 },
];

const ACCENT_STYLES: Record<
  TimelineMilestone["accent"],
  { border: string; hoverBorder: string; glow: string; hoverBg: string; dot: string; year: string }
> = {
  cyan: {
    border: "rgba(56, 189, 248, 0.32)",
    hoverBorder: "rgba(56, 189, 248, 0.85)",
    glow: "0 0 26px rgba(56, 189, 248, 0.28)",
    hoverBg: "linear-gradient(155deg, rgba(14, 165, 233, 0.24), rgba(8, 19, 44, 0.92))",
    dot: "#38bdf8",
    year: "#38bdf8",
  },
  blue: {
    border: "rgba(59, 130, 246, 0.35)",
    hoverBorder: "rgba(96, 165, 250, 0.88)",
    glow: "0 0 26px rgba(59, 130, 246, 0.28)",
    hoverBg: "linear-gradient(155deg, rgba(37, 99, 235, 0.25), rgba(8, 19, 44, 0.92))",
    dot: "#60a5fa",
    year: "#60a5fa",
  },
  violet: {
    border: "rgba(139, 92, 246, 0.60)",
    hoverBorder: "rgba(167, 139, 250, 0.95)",
    glow: "0 0 34px rgba(139, 92, 246, 0.36)",
    hoverBg: "linear-gradient(155deg, rgba(139, 92, 246, 0.32), rgba(17, 24, 62, 0.95))",
    dot: "#a78bfa",
    year: "#c4b5fd",
  },
  emerald: {
    border: "rgba(52, 211, 153, 0.55)",
    hoverBorder: "rgba(52, 211, 153, 0.95)",
    glow: "0 0 32px rgba(16, 185, 129, 0.32)",
    hoverBg: "linear-gradient(155deg, rgba(16, 185, 129, 0.26), rgba(8, 28, 44, 0.94))",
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
        m.featured ? "p-4 sm:p-4.5" : "p-3.5"
      } ${isHovered ? "-translate-y-1.5" : ""}`}
      style={{
        borderWidth: m.featured ? "1.5px" : "1px",
        borderColor: isHovered ? st.hoverBorder : st.border,
        boxShadow: isHovered ? st.glow : m.featured ? "0 0 22px rgba(56, 189, 248, 0.16)" : undefined,
        background: isHovered ? st.hoverBg : baseBg,
      }}
    >
      {m.eraLabel && (
        <div
          className="inline-flex items-center gap-1.5 mono text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2"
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

      <div className="flex items-start gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={m.logo}
          alt={m.organization}
          width={m.featured ? 42 : 36}
          height={m.featured ? 42 : 36}
          className="rounded-lg flex-shrink-0"
          style={{
            width: m.featured ? 42 : 36,
            height: m.featured ? 42 : 36,
            objectFit: "contain",
            background: m.logoBg || "transparent",
            padding: m.logoBg ? 3 : 0,
            border: `1px solid ${st.border}`,
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="mono text-[10.5px] font-bold tracking-wide" style={{ color: st.year }}>
            {m.year}
          </div>
          <h3
            className={`font-bold fo-ink leading-snug mt-0.5 transition-colors ${
              m.featured ? "text-[14.5px] sm:text-[15px]" : "text-[13px]"
            }`}
          >
            {m.title}
          </h3>
        </div>
      </div>

      {m.cardSummary && (
        <p className="mt-2 text-[11.5px] leading-snug fo-body line-clamp-2">{m.cardSummary}</p>
      )}

      <div className="mt-2.5 pt-2 space-y-1" style={{ borderTop: "1px solid rgba(148, 163, 184, 0.16)" }}>
        <p className="text-[11.5px] font-medium fo-body truncate">{m.organization}</p>
        <div className="flex items-center justify-between gap-2 text-[11px] fo-muted">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin size={11} style={{ color: st.year }} className="flex-shrink-0" />
            <span className="truncate">{m.location}</span>
          </span>
          <span
            className="mono text-[10.5px] font-semibold flex-shrink-0 group-hover:translate-x-0.5 transition-transform"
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

  const handleOpen = (m: TimelineMilestone, roleIdx = 0) => {
    setOpenRole(roleIdx);
    setSelected(m);
  };

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="fo-kicker mb-2">Career Progression &amp; Journey · 2009 – Present</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Work Experience &amp; Journey</h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-3.5 text-[15.5px] fo-muted max-w-3xl mx-auto">
            Academic &amp; leadership foundations into 5+ years of production data engineering at Delphi Analytics and independent EdTech consulting.
          </p>
        </div>

        {/* DESKTOP (lg+): Full-Width Stretched Curved Pipeline */}
        <div className="hidden lg:block mt-10 fo-card p-5 xl:p-6 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-end mb-1">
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

          <div className="relative w-full" style={{ height: 470 }}>
            {/* Animated Curved SVG Track + Traveling Glowing Data Packets */}
            <svg
              viewBox="0 0 1400 470"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                  <stop offset="48%" stopColor="#3b82f6" stopOpacity="0.85" />
                  <stop offset="72%" stopColor="#a855f7" stopOpacity="0.95" />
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
                d="M 16 236 C 140 226, 210 256, 298 248 C 390 240, 420 214, 500 220 C 590 226, 625 258, 707 252 C 805 245, 865 222, 966 228 C 1075 234, 1165 238, 1260 234 L 1384 228"
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M 16 236 C 140 226, 210 256, 298 248 C 390 240, 420 214, 500 220 C 590 226, 625 258, 707 252 C 805 245, 865 222, 966 228 C 1075 234, 1165 238, 1260 234 L 1384 228"
                fill="none"
                stroke="url(#pipeGrad)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M 16 236 C 140 226, 210 256, 298 248 C 390 240, 420 214, 500 220 C 590 226, 625 258, 707 252 C 805 245, 865 222, 966 228 C 1075 234, 1165 238, 1260 234 L 1384 228"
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
                  <circle r={pIdx === 0 ? "6.5" : "4.5"} fill={pIdx === 2 ? "#34d399" : "#38bdf8"} opacity="0.9">
                    <animateMotion dur="4.5s" begin={`${delay}s`} repeatCount="indefinite">
                      <mpath href="#careerTrack" />
                    </animateMotion>
                  </circle>
                  <circle r="2.3" fill="#ffffff">
                    <animateMotion dur="4.5s" begin={`${delay}s`} repeatCount="indefinite">
                      <mpath href="#careerTrack" />
                    </animateMotion>
                  </circle>
                </g>
              ))}

              {MILESTONES.map((m, idx) => {
                const pos = DESKTOP_POSITIONS[idx];
                const st = ACCENT_STYLES[m.accent];
                const y2 = pos.dir === "up" ? pos.nodeY - pos.stemH : pos.nodeY + pos.stemH;
                const isActive = hoveredId === m.id;
                return (
                  <g key={m.id}>
                    <line
                      x1={pos.nodeX}
                      y1={pos.nodeY}
                      x2={pos.nodeX}
                      y2={y2}
                      stroke={st.dot}
                      strokeOpacity={isActive ? "1" : "0.6"}
                      strokeWidth={isActive ? "2.6" : "1.8"}
                    />
                    <circle
                      cx={pos.nodeX}
                      cy={pos.nodeY}
                      r={isActive ? "18" : "13"}
                      fill="none"
                      stroke={st.dot}
                      strokeOpacity={isActive ? "0.85" : "0.35"}
                    >
                      <animate attributeName="r" values="8;18;8" dur={`${2.2 + idx * 0.2}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.75;0.12;0.75" dur={`${2.2 + idx * 0.2}s`} repeatCount="indefinite" />
                    </circle>
                    <circle
                      cx={pos.nodeX}
                      cy={pos.nodeY}
                      r={isActive ? "8.5" : m.featured ? "7.5" : "6.5"}
                      fill={isActive ? st.dot : "#020617"}
                      stroke={st.dot}
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}

              <circle cx="1384" cy="228" r="10" fill="none" stroke="#34d399" strokeWidth="2">
                <animate attributeName="r" values="6;22" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="1384" cy="228" r="4.5" fill="#34d399" />
            </svg>

            {/* Positioned Milestone Cards */}
            {MILESTONES.map((m, idx) => {
              const pos = DESKTOP_POSITIONS[idx];
              return (
                <div
                  key={m.id}
                  className="absolute"
                  style={{
                    left: pos.cardX,
                    top: pos.cardY,
                    width: pos.width,
                    zIndex: hoveredId === m.id ? 20 : m.featured ? 14 : 10,
                  }}
                >
                  <MilestoneCard
                    m={m}
                    isHovered={hoveredId === m.id}
                    onHover={setHoveredId}
                    onSelect={(item) => handleOpen(item, 0)}
                  />
                </div>
              );
            })}
          </div>

          {/* Bottom Career Ladder Heading & Step Strip: Data Analyst -> Senior Data Engineer -> Freelance */}
          <div className="mt-2 pt-4" style={{ borderTop: "1px solid var(--fo-border)" }}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-[12.5px] font-bold fo-ink">
                <Briefcase size={14} style={{ color: "var(--fo-accent)" }} />
                <span>Career Progression: Data Analyst (2021) → Senior Data Analyst &amp; Engineer (2026) → Freelance EdTech Consultant</span>
              </div>
              <span className="mono text-[11px] fo-muted">Click any role step for full details</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5">
              {CAREER_PROGRESSION_STEPS.map((step, sIdx) => {
                const targetMilestone = MILESTONES.find((m) => m.id === step.milestoneId)!;
                const isConsult = step.milestoneId === "freelance";
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => handleOpen(targetMilestone, step.roleIndex)}
                    className="text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer hover:-translate-y-0.5"
                    style={{
                      background: isConsult ? "rgba(16, 185, 129, 0.12)" : "rgba(56, 189, 248, 0.08)",
                      border: `1px solid ${isConsult ? "rgba(52, 211, 153, 0.35)" : "rgba(56, 189, 248, 0.25)"}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className="mono text-[10px] font-bold"
                        style={{ color: isConsult ? "#34d399" : "var(--fo-accent)" }}
                      >
                        0{sIdx + 1} · {step.period}
                      </span>
                    </div>
                    <div className="text-[12px] font-semibold fo-ink mt-0.5 truncate">{step.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET (<lg): Vertical Running Pipeline */}
        <div className="lg:hidden mt-8 space-y-6">
          <div className="relative pl-6 space-y-4">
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
                    onSelect={(item) => handleOpen(item, 0)}
                  />
                </div>
              );
            })}
          </div>

          {/* Mobile Career Progression Strip */}
          <div className="fo-card p-4 rounded-2xl">
            <div className="text-[12.5px] font-bold fo-ink mb-2.5">
              Data Analyst (2021) → Senior Data Analyst &amp; Engineer (2026) → Freelance Consultant
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CAREER_PROGRESSION_STEPS.map((step, sIdx) => {
                const targetMilestone = MILESTONES.find((m) => m.id === step.milestoneId)!;
                const isConsult = step.milestoneId === "freelance";
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => handleOpen(targetMilestone, step.roleIndex)}
                    className="text-left px-3 py-2 rounded-xl cursor-pointer"
                    style={{
                      background: isConsult ? "rgba(16, 185, 129, 0.12)" : "rgba(56, 189, 248, 0.08)",
                      border: `1px solid ${isConsult ? "rgba(52, 211, 153, 0.35)" : "rgba(56, 189, 248, 0.25)"}`,
                    }}
                  >
                    <div className="mono text-[10px] font-bold" style={{ color: isConsult ? "#34d399" : "var(--fo-accent)" }}>
                      0{sIdx + 1} · {step.period}
                    </div>
                    <div className="text-[12px] font-semibold fo-ink mt-0.5 truncate">{step.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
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
                    width={52}
                    height={52}
                    className="rounded-xl flex-shrink-0"
                    style={{
                      width: 52,
                      height: 52,
                      objectFit: "contain",
                      background: selected.logoBg || "transparent",
                      padding: selected.logoBg ? 4 : 0,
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
