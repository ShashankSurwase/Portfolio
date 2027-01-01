// Full domain detail shown when a domain card is clicked.
// Content sourced from 02_Domains/*/01_Domain_Summary (anonymized — no client names).

export interface DomainDetail {
  id: string;
  name: string;
  clients: string;
  tagline: string;
  overview: string;
  engagements: { title: string; points: string[] }[];
  metrics: string[];
  dataFlow: string;
  stack: string[];
}

export const DOMAINS: DomainDetail[] = [
  {
    id: "ecommerce",
    name: "E-commerce & Retail",
    clients: "3 E-Commerce brands",
    tagline:
      "Reusable C-Suite Single Source of Truth (SSOT) across 3 E-Commerce brands (31+ sources) — automating multi-portal & D2C collection with AWS S3 backups, PostgreSQL→ClickHouse migration, internal catalog/Parent–Child SKU profit mapping, 300+ table monitoring, and 30 self-serve BI dashboards.",
    overview:
      "Engineered a combined, reusable 7-module data, BI, MIS & observability platform deployed across 3 consumer E-Commerce companies. Eliminated daily Account Manager manual report chasing (3–4 people × ~3 hrs/day), migrated high-volume workloads from PostgreSQL to ClickHouse with immutable AWS S3 raw backups, mapped disparate marketplace catalogs onto internal master & Parent–Child SKUs for true profit math, and aligned daily operations and C-Suite leadership on one governed source of truth.",
    engagements: [
      {
        title: "Omnichannel Automation, PostgreSQL → ClickHouse Migration & SKU Mapping (Modules 01–03)",
        points: [
          "130+ Airflow DAGs, Playwright/Selenium + Gmail IMAP 2FA OTP bots, and 7 FastAPI webhooks unifying 31+ sources (marketplaces, Q-Commerce, own D2C websites, WMS/OMS, 3PL couriers, 100+ POS, GT) with immutable AWS S3 raw Parquet backups — saving 3–4 Account Managers ~3 hrs/day.",
          "Migrated heavy analytical workloads from PostgreSQL to ClickHouse OLAP (`unified_sales_fact` 129 cols, `SKU × Facility` inventory 92 cols), mapping marketplace IDs (`ASIN`, `FSN`, `Style ID`) and Parent–Child/combo SKUs onto internal master catalogs for accurate revenue, Cancel/RTO/DTO returns, margins & profit.",
          "Computed True In-Stock ADS (excluding OOS days), Days of Health (`>120d` ageing), `M/L/XL` size-set fill rate, 70-day factory Pre-PO plans, and 5-org RBAC store views.",
        ],
      },
      {
        title: "GA4 Attribution, Automated MIS, Observability & 30-Dashboard BI Hub (Modules 04–07)",
        points: [
          "Unified marketplace ads (internal SKU + `<10d` low-stock pause guard) with raw GA4 BigQuery funnels and 30-day First-Touch vs. Last-Click attribution (`ROAS`, `TACoS`, `MER`, `CAC`).",
          "Automated Daily/Weekly/Monthly A4 email MIS across 16 channels (`7 AM / 8 AM / 11 AM`) tracking MTD target pacing and `CM1/CM2` margin — saving 80+ analyst hrs/month.",
          "Governed 300+ tables (`1h/3h/20h` lag SLAs, `<0.15%` duplicacy, `3σ` anomaly checks, 2-track Account Manager vs. Engineer alerts) feeding 30 Power BI / Superset dashboards with chart-level insights and 1-click `.XLSX`/`.CSV` raw exports (`70%` fewer ad-hoc asks).",
        ],
      },
    ],
    metrics: [
      "3 E-Commerce brands",
      "31+ source systems",
      "3–4×3h/day ops saved",
      "PostgreSQL → ClickHouse",
      "AWS S3 raw backups",
      "300+ tables monitored",
      "30 BI + .XLSX exports",
      "80+ hrs/mo MIS saved",
    ],
    dataFlow:
      "31+ Portals / Own D2C / WMS / 3PL / POS / GA4 BigQuery → Playwright 2FA + Airflow + FastAPI → AWS S3 Raw Backups → PostgreSQL → ClickHouse OLAP (Catalog & Parent–Child SKU Mapping) → 300+ Table Observability Gate → 30 BI Dashboards (1-Click Raw Export) + 16-Channel MIS",
    stack: [
      "Python", "SQL", "Apache Airflow", "ClickHouse", "AWS S3 Parquet", "Playwright / Selenium",
      "FastAPI Webhooks", "Google BigQuery / GA4", "Power BI", "Apache Superset", "Grafana", "PostgreSQL",
    ],
  },
  {
    id: "edtech",
    name: "EdTech & Student Analytics",
    clients: "2 coaching institutes",
    tagline:
      "Unified 11-module data, assessment, BI & AI R&D platform for 3,000+ students/year across Grades 8–12 (Board · IIT-JEE · NEET) — from 15-year Excel silos to ~30-min OMR/PDF delivery and 6 role-aware Grafana suites.",
    overview:
      "Two coaching institutions — one Foundation center for Grades 8–10 (subjective board prep) and one Competitive Entrance center for Grades 11–12 (IIT-JEE & NEET OMR + 15 years of local Excel archives). Staff burned 30–40 hrs/week manually stitching 7 disconnected sources at ~80% accuracy. I built 9 production systems (ETL, ~30-min OMR scoring, 3-source attendance, DQ Green Signal Gate, printable PDFs, 6 Grafana suites, Student/Parent Portal, Q-Bank & SWOT PDFs, Admissions CRM & MIS) plus 2 AI R&D feasibility studies.",
    engagements: [
      {
        title: "Production Data, Quality & Assessment Automation (Modules 01–05)",
        points: [
          "Multi-source Python + Apache Airflow ETL unifying 7 sources (ERP/CRM portal, Drive OMR dumps, G-Sheets configs, LMS API, RFID/IoT) + 15-year Excel archives into 70+ PostgreSQL tables and 15+ Views/MVs with Grafana lag & Slack/Email DQ alerts.",
          "Automated OMR scoring engine syncing Drive every 15 min — standardized BONUS/CANCELLED/BLANK rules and delivering ranked results to DTP & Faculty in ~30 minutes (down from 1–2 days).",
          "3-source attendance reconciliation (Biometric/RFID + Faculty lecture sheets + Mentor leave registers) every 15 min driving ≤1-hr safety alerts, verified calling lists, and EOD parent digests.",
          "Pre-report PostgreSQL schema & data checkpoint gate posting Slack QA alerts on failure and emitting a GREEN Signal via DAG interdependency before MIS, PDFs, or BI run.",
          "Automated printable PDF suite (8-test TPR, TBR, Scoresheets, MSR) cutting DTP turnaround from 2–3 days to ~30 minutes.",
        ],
      },
      {
        title: "Role BI, Student Portal, Q-Bank, Admissions & AI R&D (Modules 06–11)",
        points: [
          "6 role-aware Grafana decision dashboards (95+ KPIs + embedded 'How to Read & Decide' guides) for Student/Parent PTMs, Faculty Test/EMD triage, HOD Chapter Priority, Retention & Prediction, Faculty Appraisal, and Executive Growth.",
          "Branded Android & iOS Student/Parent Portal with per-student login, 500-pt habit gamification, homework deadline audits, SWOT, and 1-click 7-KPI & 9-chapter diagnostic PDFs.",
          "Centralized PostgreSQL Question Bank (3,000+ DTP AI-scan seed + ~50 Qs/subj/wk via HOD-governed Sheet & mid-week Airflow PK sync) powering exams, HW & password-protected EOD SWOT practice PDFs.",
          "Dual-approval Admissions CRM + GCP geocoding (~15 feeder schools) powering a live 2-page Grafana suite and 9:00 AM / 2:00 PM daily executive MIS.",
          "2 AI R&D studies: Edge Vision-AI classroom comprehension (15-min cues, 0 raw video stored) & Mistral OCR + Pixtral-12B subjective grading POC with 6 documented production blockers.",
        ],
      },
    ],
    metrics: [
      "3,000+ students/year",
      "9 Prod + 2 R&D modules",
      "70+ PostgreSQL tables",
      "1–2 days → ~30 min OMR/PDF",
      "80% → 99%+ accuracy",
      "30–40 hrs/week saved",
      "6 Grafana suites (95+ KPIs)",
      "3,000+ Q-Bank + ~50/wk",
    ],
    dataFlow:
      "7 institute sources + 15-yr Excel archives → Python + Apache Airflow → PostgreSQL (70+ tables, 15+ Views/MVs) → 15-min DQ Green Signal Gate → 6 Grafana decision suites · Student/Parent Portal · ~30-min Drive PDFs · SWOT Q-Bank · 9 AM/2 PM Admissions MIS · Slack/Email alerts",
    stack: [
      "Python", "SQL", "PostgreSQL", "Apache Airflow", "Grafana", "Apache Superset",
      "Google Drive & Sheets", "GCP Geocoding", "Slack API", "Mistral OCR / Pixtral", "Edge Vision-AI",
    ],
  },
  {
    id: "energy",
    name: "Renewable Energy (Solar)",
    clients: "Solar IPP (50+ plants)",
    tagline:
      "Cloud Solar Data Engineering pipeline syncing ~250 inverters across 50+ plants in India via SFTP, AWS S3, AWS Lambda, and Amazon Redshift Auto-Copy — plus Redshift schema design & billing architecture.",
    overview:
      "Owned the Data Engineering layer for a solar company operating 50+ plants (~250 inverters / dataloggers) across India. Synced continuous 5-minute telemetry from plant dataloggers over SFTP into AWS S3, built AWS Lambda functions and Amazon Redshift Auto-Copy ingestion, designed and maintained clean Redshift warehouse schemas, and created SQL billing schemas and aggregation logic.",
    engagements: [
      {
        title: "SFTP Ingestion, AWS Lambda & Redshift Auto-Copy (Modules 01–02)",
        points: [
          "Synced 5-minute datalogger telemetry from 50+ solar plants (~250 inverters) across India over SFTP into structured AWS S3 landing zones with immutable raw file backups.",
          "Wrote AWS Lambda functions to parse, validate timestamps, clean multi-format inverter logs, and trigger reliable Amazon Redshift Auto-Copy ingestion without persistent DB connection bottlenecks.",
          "Designed and maintained Amazon Redshift warehouse schemas covering telemetry landing tables, plant/device definition mappings (safe UPSERT patterns preserving curated metadata), and incremental load watermarks.",
        ],
      },
      {
        title: "Generation Aggregation & Billing Schema Design (Module 03)",
        points: [
          "Created SQL-driven generation aggregation tables and structured billing schemas in Amazon Redshift linking processed inverter telemetry to plant tariff models.",
          "Maintained schema integrity and row-level auditability across ongoing plant additions so finance billing outputs reconcile directly back to datalogger files.",
        ],
      },
    ],
    metrics: [
      "50+ solar plants",
      "~250 inverters synced",
      "SFTP → AWS S3",
      "AWS Lambda parsing",
      "Redshift Auto-Copy",
      "Schema design & maint.",
      "Billing SQL & schemas",
    ],
    dataFlow:
      "Plant Dataloggers (50+ plants, ~250 inverters) → SFTP → AWS S3 (Raw Backup) → AWS Lambda (Clean & Normalize) → Amazon Redshift Auto-Copy → Designed Redshift Telemetry & Billing Schemas",
    stack: [
      "Python", "SQL", "Amazon Redshift", "Redshift Auto-Copy", "AWS Lambda", "AWS S3",
      "SFTP", "Database Schema Design", "PostgreSQL",
    ],
  },
];
