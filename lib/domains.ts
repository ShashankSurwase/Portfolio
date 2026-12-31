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
      "Complete data platforms for three consumer brands selling one SKU across up to 31 channels — marketplaces, D2C sites, quick-commerce and offline retail.",
    overview:
      "Three separate engagements: a D2C apparel brand (India), a personal-care brand (India + UAE), and a K-beauty cosmetics brand (India). In each case the business could not get one reliable cross-channel number. I built the full stack — raw platform exports to unified warehouse to dashboards, ML and automated reporting — with strict revenue traceability.",
    engagements: [
      {
        title: "D2C Apparel Brand (India)",
        points: [
          "131 production Airflow DAGs integrating 31 source systems — Amazon SP-API, Vendor Central & Ads, Flipkart, Myntra, Ajio, quick-commerce (Blinkit, Swiggy, Zepto), WMS/OMS, logistics, attribution and GA4/BigQuery.",
          "Schema-fingerprint validation (CSV header hash) catches upstream changes before bad data enters the warehouse; Excel-driven column mapping means a new marketplace needs a spreadsheet row, not code — onboarding cut from 2–5 days to 2–4 hours.",
          "1,400+ SQL transformations; Kafka consumers for same-day event data; 80+ hours/month of manual MIS eliminated.",
          "RFM segmentation (scikit-learn + R) proved the top 20% of customers drive 70–80% of revenue; product adjacency analysis deployed to live product pages; demand forecasting drives real purchase orders.",
          "Real-time cross-channel inventory visibility in Grafana across 5+ fulfilment locations.",
        ],
      },
      {
        title: "Personal-Care Brand (India + UAE)",
        points: [
          "Unified 6 platforms into one revenue view — 94,497 records, $3.78M tracked, 96.5% mapped.",
          "Recovered $1.05M in unattributed UAE marketplace revenue by root-causing an ASIN encoding bug: match rate 0% → 99.8%.",
          "5-step processing framework cut pipeline runtime 53s → 6s (8.8×) at ~15,000 records/second.",
          "Per-platform match-rate monitoring with >0.5% deviation alerts; 22+ executive KPIs on C-suite dashboards; master catalog of 1,425 products and 9,975 platform-SKU mappings.",
        ],
      },
      {
        title: "K-Beauty Brand (India)",
        points: [
          "ClickHouse warehouse built from scratch: 30+ tables over 5 source systems (ERP, OMS, Shopify, marketplace and retail sub-channels).",
          "Three standardised write patterns matched to data semantics — snapshot refresh, incremental append, delta upsert.",
          "27 production reports + version-controlled Power BI inventory dashboard covering ₹5.79 Cr revenue, 87,514 transactions, 28,419 orders.",
        ],
      },
    ],
    metrics: [
      "131 Airflow DAGs",
      "31 source systems",
      "$1.05M recovered",
      "$3.78M reconciled",
      "1,400+ SQL files",
      "~15,000 records/sec",
      "27 automated reports",
      "80+ hrs/month saved",
    ],
    dataFlow:
      "Marketplace / D2C / logistics / ads sources → REST · SFTP · Selenium · webhooks → Airflow (131 DAGs) → Python + SQL transforms → S3 + PostgreSQL → ClickHouse warehouse → Superset · Grafana · Power BI → business teams",
    stack: [
      "Python", "SQL", "Apache Airflow", "ClickHouse", "PostgreSQL", "Kafka",
      "AWS S3", "BigQuery", "Superset", "Grafana", "Power BI", "Selenium / Playwright",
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
