"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRight, X, Award, Briefcase, Sparkles, CheckCircle2 } from "lucide-react";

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
  // Popup modal content (marks, leadership, year-by-year details)
  badge: string;
  marksSummary?: string;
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
    marksSummary: "95.09% (523 / 550) · 150 / 150 Mathematics",
    highlights: [
      "95.09% aggregate (523/550) under Maharashtra State Board (Latur Divisional Board).",
      "150/150 in Mathematics, 96/100 in Science & Technology, and 97/100 in Social Sciences.",
      "Grade A in Personality Development, Scouting/Guiding & Health/Physical Education.",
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
    marksSummary: "56.67% (340 / 600) · Grade A Environment Education",
    highlights: [
      "HSC (12th Science) under Maharashtra State Board (Latur Divisional Board) — 56.67% (340/600).",
      "Grade A in Environment Education.",
      "Built core grounding in Physics, Mathematics, and Statistics before stepping into engineering.",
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
    marksSummary: "First Class (938 / 1500) · 135 / 150 Project Stage II",
    highlights: [
      "Bachelor of Engineering in Electronics Engineering from MIT Academy of Engineering (Alandi), Savitribai Phule Pune University — First Class (938/1500).",
      "Scored 135/150 in Project Stage II with electives in AI & Machine Learning and Renewable Energy Systems.",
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
    marksSummary: "73.63% (589 / 800) · Grade A",
    highlights: [
      "Post Graduate Diploma in Big Data Analytics (Feb 2020 – Jan 2021) — 73.63% (589/800), Grade A.",
      "82/100 in Data Collection & DBMS · 80/100 in Practical Machine Learning.",
      "77/100 in Linux & Cloud Computing · 75/100 in Python & Advanced Analytics.",
      "Grade A in Project Work & Grade A+ in Aptitude & General English.",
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
    badge: "5 Years · Production Scale Across 3 Domains",
    marksSummary: "$1.05M Recovered · 131 Airflow DAGs · 245 Solar Plants · −99% Lambda",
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
    badge: "Current Consulting · In-House Setup & AI Workflows",
    marksSummary: "Process Automation · In-House Analytics & Team Building · AI Workflows",
    highlights: [
      "Consulting independently for an EdTech organization in Nagpur to modernize academic and operational data workflows.",
      "Setting up their in-house analytics infrastructure from scratch — eliminating manual spreadsheet dependencies and standardizing source-to-warehouse pipelines.",
      "Building and guiding the in-house data & analytics team: structuring workflows, mentoring engineers/analysts, and establishing documentation and QA practices.",
      "Automating end-to-end process pipelines, daily/weekly reporting suites, and executive BI dashboards.",
      "Integrating modern AI tools and automated workflows to accelerate data processing, reporting creation, and daily decision-making.",
    ],
  },
];

// Desktop node positions on a 1200x430 SVG canvas
const DESKTOP_POSITIONS = [
  { cardX: "1%", cardY: "6%", nodeX: 98, nodeY: 222, stemH: 48, dir: "up" as const },
  { cardX: "17.5%", cardY: "61%", nodeX: 292, nodeY: 238, stemH: 42, dir: "down" as const },
  { cardX: "34%", cardY: "5%", nodeX: 492, nodeY: 210, stemH: 44, dir: "up" as const },
  { cardX: "50.5%", cardY: "61%", nodeX: 690, nodeY: 242, stemH: 40, dir: "down" as const },
  { cardX: "67%", cardY: "4%", nodeX: 892, nodeY: 205, stemH: 42, dir: "up" as const },
  { cardX: "83%", cardY: "57%", nodeX: 1085, nodeY: 232, stemH: 36, dir: "down" as const },
];

const ACCENT_STYLES: Record<TimelineMilestone["accent"], { border: string; glow: string; dot: string; year: string }> = {
  cyan: {
    border: "rgba(56, 189, 248, 0.35)",
    glow: "0 0 24px rgba(56, 189, 248, 0.22)",
    dot: "#38bdf8",
    year: "#38bdf8",
  },
  blue: {
    border: "rgba(59, 130, 246, 0.38)",
    glow: "0 0 24px rgba(59, 130, 246, 0.22)",
    dot: "#60a5fa",
    year: "#60a5fa",
  },
  violet: {
    border: "rgba(139, 92, 246, 0.55)",
    glow: "0 0 28px rgba(139, 92, 246, 0.28)",
    dot: "#a78bfa",
    year: "#c4b5fd",
  },
  emerald: {
    border: "rgba(52, 211, 153, 0.45)",
    glow: "0 0 26px rgba(16, 185, 129, 0.24)",
    dot: "#34d399",
    year: "#34d399",
  },
};

function MilestoneCard({
  m,
  onSelect,
}: {
  m: TimelineMilestone;
  onSelect: (m: TimelineMilestone) => void;
}) {
  const st = ACCENT_STYLES[m.accent];
  return (
    <button
      type="button"
      onClick={() => onSelect(m)}
      className="w-full text-left fo-card p-3.5 rounded-2xl cursor-pointer group transition-all duration-300 hover:-translate-y-1"
      style={{
        borderColor: st.border,
        boxShadow: m.featured ? st.glow : undefined,
        background: m.featured
          ? "linear-gradient(160deg, rgba(24, 24, 70, 0.85), rgba(8, 19, 44, 0.85))"
          : "var(--fo-card)",
      }}
    >
      <div className="flex items-start gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={m.logo}
          alt={m.organization}
          width={38}
          height={38}
          className="rounded-lg flex-shrink-0"
          style={{
            width: 38,
            height: 38,
            objectFit: "contain",
            background: m.logoBg || "transparent",
            padding: m.logoBg ? 3 : 0,
            border: "1px solid rgba(56, 189, 248, 0.25)",
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="mono text-[10.5px] font-bold tracking-wide" style={{ color: st.year }}>
            {m.year}
          </div>
          <h3 className="text-[13.5px] font-bold fo-ink leading-snug mt-0.5 line-clamp-2 group-hover:text-[var(--fo-accent)] transition-colors">
            {m.title}
          </h3>
        </div>
      </div>

      <div className="mt-2.5 pt-2 space-y-1" style={{ borderTop: "1px solid rgba(148, 163, 184, 0.14)" }}>
        <p className="text-[12px] font-medium fo-body truncate">{m.organization}</p>
        <div className="flex items-center justify-between gap-2 text-[11px] fo-muted">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin size={11} style={{ color: st.year }} className="flex-shrink-0" />
            <span className="truncate">{m.location}</span>
          </span>
          <span className="mono text-[10.5px] font-semibold flex-shrink-0 group-hover:translate-x-0.5 transition-transform" style={{ color: st.year }}>
            Details →
          </span>
        </div>
      </div>
    </button>
  );
}

export default function FolioJourney() {
  const [selected, setSelected] = useState<TimelineMilestone | null>(null);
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="fo-kicker mb-2">Life &amp; Career Pipeline · 2009 – Present</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Work Experience &amp; Journey</h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-3.5 text-[15.5px] fo-muted max-w-2xl mx-auto">
            Click any milestone along the live pipeline to view detailed marks, leadership roles, and year-by-year project impact.
          </p>
        </div>

        {/* DESKTOP (lg+): Running Curved Horizontal Pipeline Timeline */}
        <div className="hidden lg:block mt-10 fo-card p-6 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold mono uppercase tracking-wider px-3 py-1 rounded-full" style={{ background: "var(--fo-accent-soft)", color: "var(--fo-accent)", border: "1px solid var(--fo-border)" }}>
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              Interactive Career Pipeline · Click any node
            </span>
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

          <div className="relative w-full" style={{ height: 430 }}>
            {/* Animated Curved SVG Track + Traveling Glowing Data Packets */}
            <svg
              viewBox="0 0 1200 430"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.85" />
                  <stop offset="80%" stopColor="#a855f7" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.9" />
                </linearGradient>
                <filter id="glowPacket" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft outer track */}
              <path
                id="careerTrack"
                d="M 20 226 C 140 218, 210 245, 292 238 C 375 232, 415 205, 492 210 C 575 215, 610 248, 690 242 C 775 236, 815 200, 892 205 C 970 210, 1015 236, 1085 232 L 1185 224"
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Crisp core track */}
              <path
                d="M 20 226 C 140 218, 210 245, 292 238 C 375 232, 415 205, 492 210 C 575 215, 610 248, 690 242 C 775 236, 815 200, 892 205 C 970 210, 1015 236, 1085 232 L 1185 224"
                fill="none"
                stroke="url(#pipeGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Dashed moving energy wave */}
              <path
                d="M 20 226 C 140 218, 210 245, 292 238 C 375 232, 415 205, 492 210 C 575 215, 610 248, 690 242 C 775 236, 815 200, 892 205 C 970 210, 1015 236, 1085 232 L 1185 224"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="2.5"
                strokeDasharray="14 26"
                strokeLinecap="round"
              >
                <animate attributeName="stroke-dashoffset" from="160" to="0" dur="3.2s" repeatCount="indefinite" />
              </path>

              {/* Glowing traveling packets along the curve */}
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

              {/* Stems & Milestone Nodes */}
              {MILESTONES.map((m, idx) => {
                const pos = DESKTOP_POSITIONS[idx];
                const st = ACCENT_STYLES[m.accent];
                const y2 = pos.dir === "up" ? pos.nodeY - pos.stemH : pos.nodeY + pos.stemH;
                return (
                  <g key={m.id}>
                    <line
                      x1={pos.nodeX}
                      y1={pos.nodeY}
                      x2={pos.nodeX}
                      y2={y2}
                      stroke={st.dot}
                      strokeOpacity="0.6"
                      strokeWidth="1.8"
                    />
                    <circle cx={pos.nodeX} cy={pos.nodeY} r="13" fill="none" stroke={st.dot} strokeOpacity="0.35">
                      <animate attributeName="r" values="8;17;8" dur={`${2.4 + idx * 0.2}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;0.1;0.7" dur={`${2.4 + idx * 0.2}s`} repeatCount="indefinite" />
                    </circle>
                    <circle cx={pos.nodeX} cy={pos.nodeY} r="6.5" fill="#020617" stroke={st.dot} strokeWidth="2.5" />
                  </g>
                );
              })}

              {/* End pulse at Next Deployment */}
              <circle cx="1185" cy="224" r="10" fill="none" stroke="#34d399" strokeWidth="2">
                <animate attributeName="r" values="6;22" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="1185" cy="224" r="4.5" fill="#34d399" />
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
                    width: "16.2%",
                    zIndex: m.featured ? 12 : 10,
                  }}
                >
                  <MilestoneCard m={m} onSelect={handleOpen} />
                </div>
              );
            })}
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
                <MilestoneCard m={m} onSelect={handleOpen} />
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
                {selected.marksSummary && (
                  <div
                    className="p-4 rounded-xl flex items-start gap-2.5"
                    style={{ background: "rgba(16, 185, 129, 0.10)", borderLeft: "3px solid #34d399" }}
                  >
                    <Award size={18} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div className="text-[14px] font-semibold fo-ink mono">{selected.marksSummary}</div>
                  </div>
                )}

                <div>
                  <div className="fo-kicker mb-2.5 flex items-center gap-1.5">
                    <Sparkles size={13} /> Key Details &amp; Achievements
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
