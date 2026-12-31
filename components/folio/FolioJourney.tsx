"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, ChevronDown, GraduationCap, GitCommitHorizontal, Award } from "lucide-react";
import { PROFILE } from "@/lib/profile";

interface FoundationMilestone {
  period: string;
  version: string;
  title: string;
  institution: string;
  academic: string;
  highlights: string[];
  commitNote: string;
}

const FOUNDATIONS: FoundationMilestone[] = [
  {
    period: "2020 – 2021",
    version: "v2021.01",
    title: "PG Diploma in Big Data Analytics (PG-DBDA)",
    institution: "C-DAC ACTS / KNOW-IT, Pune (Feb 2020 – Jan 2021)",
    academic: "73.63% (589/800) · Grade A",
    highlights: [
      "82/100 Data Collection & DBMS · 80/100 Practical ML · 77/100 Linux & Cloud · 75/100 Python & Analytics.",
      "Grade A in Project Work & Grade A+ in Aptitude & General English.",
    ],
    commitNote: "chore: ingest_big_data — pivoted from electronics to data engineering with Grade A in Python, DBMS, Cloud & ML.",
  },
  {
    period: "2015 – 2019",
    version: "v2019.05",
    title: "B.E. Electronics Engineering & Campus Leadership",
    institution: "MIT Academy of Engineering (Alandi), Savitribai Phule Pune University",
    academic: "First Class (938/1500) · 135/150 Project Stage II",
    highlights: [
      "Electives in AI & Machine Learning and Renewable Energy Systems.",
      "Department Vice President (3rd Yr), Department Treasurer (4th Yr), active NSS member (3rd–4th Yr) & college-level event lead.",
    ],
    commitNote: "feat: engineering_and_leadership — combined Electronics Engineering with VP, Treasurer, NSS & event leadership.",
  },
  {
    period: "2011 – 2013",
    version: "v2013.02",
    title: "Higher Secondary (HSC 12th Science)",
    institution: "Maharashtra State Board (Latur Divisional Board)",
    academic: "56.67% (340/600) · Grade A in Environment Education",
    highlights: [
      "Core grounding in Physics, Mathematics & Statistics before entering engineering.",
    ],
    commitNote: "chore: science_pivot — built core grounding in Physics, Mathematics & Statistics before stepping into engineering.",
  },
  {
    period: "2009 – 2011",
    version: "v2011.03",
    title: "School Foundations & NCC Discipline (SSC 10th)",
    institution: "Maharashtra State Board (Latur Divisional Board)",
    academic: "95.09% (523/550) · 150/150 Mathematics",
    highlights: [
      "96/100 Science & Tech · 97/100 Social Sciences · Grade A in Personality Dev, Scouting/Guiding & PE.",
      "NCC (9th & 10th): Served as Company Havildar Major (CHM) building discipline and team coordination.",
    ],
    commitNote: "init: school_foundations — mastered math fundamentals (150/150) and learned disciplined leadership as NCC CHM.",
  },
];

// One company (Delphi Analytics, Nagpur), Jun 2021 → present — five-step growth.
// Listed most-recent first (current role on top).
const ROLES = [
  {
    title: "Senior Data Analyst & Engineer",
    period: "Oct 2024 – Present",
    focus: "Solar EMS & Multi-Client Data Platforms",
    points: [
      "Own the cloud Energy Management System end-to-end for a utility-scale solar producer — 245 plants monitored in real time to the IEC 61724 standard.",
      "Re-architected serverless IoT ingestion (SFTP → S3 → Lambda → Redshift): cut Lambda invocations 864k → 8.6k/month (−99%) and eliminated Redshift connection-limit failures.",
      "Rebuilt the KPI engine — Performance Ratio was silently 6–17× wrong across 13 dashboards — to within ±2% of IEC 61724, and added a real-time alarm engine cutting fault detection from T+1 day to ≤10 minutes.",
      "Automated Daily Generation Reports and tariff-based invoicing (95+ hrs/month saved); optimised databases and Airflow DAGs to cut infrastructure cost 20–30%.",
      "Own client requirements and delivery end-to-end across solar, e-commerce and edtech (Jira / Bitrix24).",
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
];

export default function FolioJourney() {
  const [openRole, setOpenRole] = useState(0); // current role expanded by default; -1 = all closed
  const [openEdu, setOpenEdu] = useState(0); // PG-DBDA expanded by default

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="fo-kicker mb-2">Life &amp; Career Pipeline · 2009 – 2026+</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Work Experience &amp; Journey</h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-4 text-[15.5px] fo-muted max-w-3xl mx-auto">
            Verified academic foundations and campus leadership leading into 5+ years of production data engineering at Delphi Analytics (Nagpur).
          </p>
        </div>

        {/* Full-Width Career Pipeline Motion Graphic (GIF) */}
        <div className="mt-10 fo-card overflow-hidden p-2 sm:p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Portfolio/career-pipeline.gif"
            alt="Life and Career Pipeline Timeline from 2009–2011 School Foundations to Delphi Analytics Nagpur Production Scale and 2026+ Next Deployment"
            width={1280}
            height={608}
            className="w-full h-auto block rounded-xl"
            style={{ aspectRatio: "1280 / 608", objectFit: "cover" }}
          />
        </div>

        {/* Wide Fit-to-Page 2-Column Layout: Before Delphi (Left 5 cols) + Delphi Year-by-Year (Right 7 cols) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Before Delphi — Academic & Campus Leadership (2009–2021) */}
          <div className="lg:col-span-5 fo-card overflow-hidden">
            <div
              className="flex items-center justify-between gap-3 p-5"
              style={{ background: "var(--fo-bg-soft)", borderBottom: "1px solid var(--fo-border)" }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--fo-accent-soft)", color: "var(--fo-accent)", border: "1px solid var(--fo-border)" }}
                >
                  <GraduationCap size={19} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[17px] sm:text-[18px] font-bold fo-ink leading-tight">
                    Foundations &amp; Leadership
                  </h3>
                  <p className="text-[12.5px] fo-muted mt-0.5">
                    2009 – 2021 · Before Delphi Analytics
                  </p>
                </div>
              </div>
              <span className="fo-tag !text-[10.5px]">4 Stages</span>
            </div>

            <div>
              {FOUNDATIONS.map((m, idx) => {
                const isOpen = openEdu === idx;
                return (
                  <div key={m.version} style={{ borderTop: idx === 0 ? "none" : "1px solid var(--fo-border)" }}>
                    <button
                      type="button"
                      onClick={() => setOpenEdu(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start gap-3 text-left px-5 py-4 transition-colors cursor-pointer"
                      style={{ background: isOpen ? "var(--fo-accent-soft)" : "transparent" }}
                    >
                      <span
                        className="mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: isOpen ? "var(--fo-accent)" : "var(--fo-accent-soft)",
                          color: isOpen ? "#020617" : "var(--fo-accent)",
                        }}
                      >
                        <Award size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="mono text-[11.5px] font-bold" style={{ color: "var(--fo-accent)" }}>
                            {m.period}
                          </span>
                          <span className="mono text-[10.5px] px-2 py-0.5 rounded-full fo-muted" style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}>
                            {m.version}
                          </span>
                        </span>
                        <span className="block text-[15px] font-bold fo-ink leading-snug mt-1">
                          {m.title}
                        </span>
                        <span className="block text-[12px] fo-muted mt-0.5">{m.institution}</span>
                        <span className="inline-block text-[11.5px] font-semibold text-emerald-400 mt-1 mono">
                          {m.academic}
                        </span>
                      </span>
                      <ChevronDown
                        size={17}
                        className="flex-shrink-0 mt-1 transition-transform duration-300"
                        style={{ color: "var(--fo-muted)", transform: isOpen ? "rotate(180deg)" : "none" }}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          style={{ overflow: "hidden" }}
                        >
                          <div className="px-5 pb-4 pt-1 pl-16 space-y-2.5">
                            <ul className="space-y-2">
                              {m.highlights.map((h) => (
                                <li key={h} className="flex gap-2.5 text-[13px] leading-relaxed fo-body">
                                  <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--fo-accent)" }} />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                            <div
                              className="p-2.5 rounded-lg flex items-start gap-2 text-[11.5px] mono fo-muted"
                              style={{ background: "var(--fo-bg-soft)", border: "1px solid var(--fo-border)" }}
                            >
                              <GitCommitHorizontal size={14} style={{ color: "var(--fo-accent)" }} className="flex-shrink-0 mt-0.5" />
                              <span>{m.commitNote}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Delphi Analytics (Nagpur) — Year-by-Year Work Experience (Jun 2021 – Present) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="fo-card overflow-hidden">
              {/* Company header */}
              <div
                className="flex flex-wrap items-center justify-between gap-4 p-5"
                style={{ background: "var(--fo-bg-soft)", borderBottom: "1px solid var(--fo-border)" }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/Portfolio/delphi-logo.jpg"
                    alt="Delphi Analytics logo"
                    width={48}
                    height={48}
                    className="rounded-xl flex-shrink-0"
                    style={{ width: 48, height: 48, objectFit: "contain", background: "#ffffff", border: "1px solid var(--fo-border)", padding: 4 }}
                  />
                  <div className="min-w-0">
                    <h3 className="text-[18px] sm:text-[20px] font-bold fo-ink leading-tight">
                      {PROFILE.company} <span className="text-[13px] font-normal fo-muted">(SDSM Analytics Pvt. Ltd.)</span>
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] fo-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} style={{ color: "var(--fo-accent)" }} /> {PROFILE.companyLocation}
                      </span>
                      <span className="mono text-[12px]">Jun 2021 – Present · 5 roles</span>
                    </div>
                  </div>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mono"
                  style={{
                    background: "rgba(16, 185, 129, 0.14)",
                    border: "1px solid rgba(16, 185, 129, 0.4)",
                    color: "#34d399",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Immediate Joiner · Open to Roles
                </span>
              </div>

              {/* Role accordion (most recent first) */}
              <div>
                {ROLES.map((r, i) => {
                  const isOpen = openRole === i;
                  return (
                    <div key={r.title} style={{ borderTop: i === 0 ? "none" : "1px solid var(--fo-border)" }}>
                      <button
                        type="button"
                        onClick={() => setOpenRole(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center gap-3 sm:gap-4 text-left px-5 py-4 transition-colors cursor-pointer"
                        style={{ background: isOpen ? "var(--fo-accent-soft)" : "transparent" }}
                      >
                        <span
                          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                          style={{
                            background: isOpen ? "var(--fo-accent)" : "var(--fo-accent-soft)",
                            color: isOpen ? "#020617" : "var(--fo-accent)",
                          }}
                        >
                          <Briefcase size={16} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                            <span className="text-[15.5px] sm:text-[16.5px] font-bold fo-ink leading-tight break-words">
                              {r.title}
                            </span>
                            <span className="mono text-[12px] font-semibold" style={{ color: "var(--fo-accent)" }}>
                              {r.period}
                            </span>
                          </span>
                          <span className="fo-tag !text-[10.5px] mt-1.5 inline-flex max-w-full">{r.focus}</span>
                        </span>
                        <ChevronDown
                          size={18}
                          className="flex-shrink-0 transition-transform duration-300"
                          style={{ color: "var(--fo-muted)", transform: isOpen ? "rotate(180deg)" : "none" }}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            style={{ overflow: "hidden" }}
                          >
                            <div className="px-5 pb-4 pt-1 pl-16">
                              <ul className="space-y-2.5">
                                {r.points.map((p) => (
                                  <li key={p} className="flex gap-2.5 text-[14px] leading-[1.65] fo-body">
                                    <span className="mt-[9px] w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--fo-accent)" }} />
                                    <span>{p}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2026+ Next Deployment Footer Card */}
            <div
              className="fo-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: "var(--fo-border-strong)" }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="mono text-[11px] font-bold" style={{ color: "var(--fo-accent)" }}>
                    2026+ · HEAD → main
                  </span>
                  <span className="mono text-[11px] text-emerald-400 font-semibold">● Next Deployment</span>
                </div>
                <p className="text-[13.5px] fo-ink font-semibold mt-0.5">
                  Data Engineer / Analytics Engineer · Pune, Bengaluru or Remote
                </p>
              </div>
              <a href="#contact" className="fo-btn !py-2 !px-4 !text-[13px] !rounded-full flex-shrink-0">
                Let&apos;s Connect →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
