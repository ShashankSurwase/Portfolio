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
    clients: "3 client brands",
    tagline:
      "Unified 7-module omnichannel data, BI, MIS & observability platform across 3 consumer brands (31+ sources) — from <10 AM automated portal/OTP ingestion to $1.05M UAE ASIN recovery and 30 enterprise dashboards.",
    overview:
      "Three separate engagements: a D2C apparel brand (India), a personal-care brand (India + UAE), and a K-beauty cosmetics brand (India). In each case teams lost hours to manual portal logins and could not get one reliable cross-channel number. I engineered the complete 7-module stack: unattended S3→ClickHouse ingestion, 129-col unified sales & 92-col inventory facts, marketplace ads + GA4 BigQuery attribution, automated 16-channel MIS, 300+ table observability, and a 30-dashboard BI suite.",
    engagements: [
      {
        title: "Omnichannel Ingestion, Modeling & Supply Chain (Modules 01–03)",
        points: [
          "130+ Airflow DAGs, Playwright/Selenium + Gmail IMAP 2FA OTP bots, and 7 systemd FastAPI webhooks unifying 31+ sources (Amazon, Flipkart, Myntra, Ajio, Q-Comm, D2C, WMS, ClickPost, 100+ EBO POS, GT) into AWS S3 Parquet → ClickHouse before 10:00 AM daily (<1 hr D2C freshness).",
          "Hourly (10 * * * *) 129-col unified_sales_fact + order-level & 180-day views with combo child-SKU revenue splits; recovered $1.05M in unattributed UAE marketplace revenue (ASIN match rate 0% → 99.8%) at ~15,000 records/sec.",
          "92-col SKU × Facility inventory fact computing True In-Stock ADS (36 channel-ADS cols), M/L/XL size-set fill rate, 70-day factory pre-PO triggers, and 5-org email/store RBAC BI.",
        ],
      },
      {
        title: "Ads Attribution, MIS, Observability & 30-Dashboard BI (Modules 04–07)",
        points: [
          "Marketplace Ads (ASIN/FSN → SKU + <10d stock guard) unified with raw GA4 BigQuery event funnels and 30-day First-Touch vs. Last-Click attribution + TACoS/MER tracking.",
          "Dependency-gated Daily/Weekly/Monthly A4 email MIS suite across 16 channels (7 AM / 8 AM D2C + 11 AM Marketplaces) with MTD pacing & CM1/CM2 margin—saving 80+ analyst hrs/month.",
          "Control Tower governing 300+ tables (1h/3h/20h lag SLAs, Delete+Insert duplicacy <0.15%, 2-track Account Manager vs. Engineer alert routing) + 30-Dashboard Power BI / Superset suite cutting ad-hoc asks by 70%.",
        ],
      },
    ],
    metrics: [
      "31+ source systems",
      "130+ Airflow DAGs",
      "$1.05M UAE recovered",
      "<10 AM & <1 hr SLAs",
      "129-col sales · 92-col inv",
      "300+ tables monitored",
      "30 BI dashboards",
      "80+ hrs/month saved",
    ],
    dataFlow:
      "31+ Marketplaces / D2C / Webhooks / WMS / POS / GT / GA4 BigQuery → Playwright OTP + Airflow (130+ DAGs) + FastAPI hooks → AWS S3 Parquet → ClickHouse (Sales & Inventory Facts, Ads/GA4 Marts) → 300+ Table Observability Gate → 30 Superset/Power BI Dashboards + 16-Channel Daily MIS",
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
    clients: "1 utility-scale solar company",
    tagline:
      "Cloud energy-management platform for a utility-scale solar power producer — 245 plants across India, monitored to the IEC 61724 standard.",
    overview:
      "A solar Independent Power Producer operating 245 plants (utility ground-mount, rooftop and captive). I owned every layer: IoT ingestion from plant dataloggers, ETL, the KPI engine, 13 dashboard surfaces, and billing/alarm automation. Signature pieces: fixing performance KPIs that were silently 6–17× wrong, re-architecting ingestion that was about to fail at scale, and adding a real-time Kinesis streaming lane feeding a two-layer staged ETL built to scale toward a 500-plant target.",
    engagements: [
      {
        title: "IoT ingestion & warehouse",
        points: [
          "Dual-protocol ingestion for two datalogger families (Modbus register parsing with scaling maps, and pre-scaled CSV) → SFTP → S3 → Lambda → Redshift; ~70,560 file events per day, historic archive backfilled to June 2021.",
          "Re-architected a Lambda-per-file design hitting Redshift's 500-connection hard limit into one scheduled ETL via Redshift Data API: 864,000 → 8,600 invocations/month (−99%), zero connection failures, headroom for 1,000+ plants.",
          "10M+ row analytics table with watermark incremental loads, 36-hour lookback for late data, deduplication and atomic writes; plant-to-dashboard freshness ≤10 minutes.",
          "Added a real-time streaming lane — producer → Kinesis → Redshift streaming materialized view — cutting latency from minutes to seconds, with a per-shard sequence-number watermark for exactly-once loads and a grouped-JSON payload 86% smaller than the CSV.",
          "Re-engineered the KPI ETL into a two-layer staged pipeline (Base ETL → clean fact table, then a Formula ETL of parallel workers applying per-site compiled-SQL overrides), idempotent on a site-name/device/timestamp key and keyed on an immutable site slug rather than fragile cross-database integer ids.",
        ],
      },
      {
        title: "KPI engine, dashboards & automation",
        points: [
          "Audited all 13 dashboards and found Performance Ratio errors of 6–17× (aggregation and unit-conversion bugs); rewrote the KPI SQL — now within ±2% of the IEC 61724 standard.",
          "13 dashboard surfaces for 12 user roles (operations, finance, management, clients) with row-level access control enforced at query level.",
          "Real-time alarm engine using absence-based detection: fault discovery 8–12 hours → ≤10 minutes, protecting ~₹2.8 lakh per 8-hour incident on a 10 MW plant.",
          "Automated Daily Generation Reports (80+ hrs/month saved) and tariff × generation PDF invoicing (15–20 hrs/month saved, billing disputes eliminated).",
        ],
      },
    ],
    metrics: [
      "245 plants",
      "≤10 min freshness",
      "seconds via streaming",
      "10M+ rows",
      "−99% Lambda cost",
      "±2% of IEC 61724",
      "13 dashboards · 12 roles",
      "95+ hrs/month saved",
    ],
    dataFlow:
      "Plant dataloggers (5-min polling) → SFTP → S3 → parsing Lambda → { real-time: Kinesis → Redshift streaming MV · batch: Auto-Copy } → two-layer staged ETL (Base → Formula, Redshift Data API) → KPI engine (IEC 61724) → FastAPI → 13 Grafana dashboards + automated reports, invoices and alarms",
    stack: [
      "Python", "SQL", "AWS Lambda", "Amazon Redshift", "Kinesis", "EventBridge", "S3",
      "PostgreSQL", "FastAPI", "Grafana", "SFTPGo", "Docker / Kubernetes", "Modbus / IoT",
    ],
  },
];
