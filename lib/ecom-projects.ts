import { EdTechProject } from "@/lib/edtech-projects";

export type StructuredProject = EdTechProject;

const ECOM_REPO_BASE = "https://github.com/ShashankSurwase/ECOM/tree/main";
const OVERVIEW_BASE = "/Portfolio/covers/ecom";

export const ECOM_PROJECTS: StructuredProject[] = [
  {
    id: "01_automated_omnichannel_data_engineering_platform",
    step: "01",
    stage: "Ingestion & Migration",
    kind: "Production",
    title: "Omnichannel Data Automation, AWS S3 Backup & PostgreSQL → ClickHouse Lakehouse",
    image: `${OVERVIEW_BASE}/01_automated_omnichannel_data_engineering_platform.gif`,
    problem:
      "Account Managers & ops teams (3–4 people × ~3 hrs/day) manually downloaded different-format reports across 31+ portals (marketplaces, Q-Commerce, D2C websites, WMS, couriers, POS) with no raw backups, while legacy PostgreSQL tables slowed down under heavy OLAP load.",
    solution:
      "130+ Apache Airflow DAGs, Playwright/Selenium + Gmail IMAP 2FA OTP bots, and 7 systemd FastAPI webhooks archiving immutable raw files in AWS S3 (Parquet) and loading standardized schemas alongside a PostgreSQL → ClickHouse warehouse migration.",
    benefit: "Eliminated daily Account Manager dependency (3–4×3h/day saved) with <10:00 AM daily & <1-hr D2C SLAs.",
    details: [
      "Unifies 31+ sources across Marketplaces, Quick-Commerce, own D2C websites, 7 live webhooks, WMS/OMS, 3PL courier tracking APIs, 100+ EBO POS stores, and GT distributors.",
      "Playwright & Selenium bots paired with Gmail IMAP clear 2FA OTPs and ingest multi-format vendor files into clean tabular schemas without human intervention.",
      "Archives immutable raw portal extracts in AWS S3 alongside ClickHouse OLAP tables migrated from PostgreSQL for sub-second analytical queries and full audit replay.",
      "Grafana monitors table MAX(timestamp) lag, base-table duplicacy, and row-count spikes so issues are resolved before morning C-Suite reviews.",
    ],
    metrics: [
      "3–4×3h/day Ops Saved",
      "31+ Sources Unified",
      "PostgreSQL → ClickHouse",
      "AWS S3 Raw Backups",
      "< 10 AM & < 1 Hr SLAs",
    ],
    tags: ["Python", "Apache Airflow", "AWS S3 Parquet", "PostgreSQL → ClickHouse", "Playwright / FastAPI", "ETL / ELT"],
    repo: `${ECOM_REPO_BASE}/01_automated_omnichannel_data_engineering_platform`,
  },
  {
    id: "02_unified_sales_fact_and_bi_suite",
    step: "02",
    stage: "Sales & Catalog SSOT",
    kind: "Production",
    title: "Unified Sales Fact & Internal Catalog / Parent–Child SKU Profit Engine",
    image: `${OVERVIEW_BASE}/02_unified_sales_fact_and_bi_suite.gif`,
    problem:
      "Different marketplaces report incompatible product IDs (ASIN, FSN, Style ID) and combo SKUs, leaving teams with conflicting revenue numbers and making true internal catalog revenue, returns, and profit impossible to compute.",
    solution:
      "Hourly (10 * * * *) ClickHouse 129-col unified_sales_fact + order-level & 180-day views normalizing marketplace and own D2C website orders while mapping all external & combo SKUs onto each brand's internal master catalog & Parent–Child SKU hierarchy.",
    benefit: "Delivered one C-Suite Single Source of Truth reconciling gross/net revenue, Cancel/RTO/DTO returns, and profit strictly on internal catalogs across 3 E-Commerce brands.",
    details: [
      "Unions Marketplaces, Quick-Commerce, own D2C websites, 100+ Retail POS stores, and 100+ GT distributors into one canonical warehouse schema.",
      "Maps heterogeneous marketplace product IDs onto internal master catalogs and splits combo orders across Parent–Child SKU weights for exact item-level revenue and profit.",
      "Hourly incremental delete-insert delta captures late deliveries, cancellations, RTOs, and customer returns without full table rebuilds.",
      "Powers executive Power BI/Superset views, Price Banding, New/Repeat order_rank cohorts, and morning MIS digests consistently.",
    ],
    metrics: [
      "129-Col Sales Fact",
      "Internal Catalog Mapping",
      "Parent–Child SKU Profit",
      "3 Brands Standardized",
    ],
    tags: ["ClickHouse", "SQL", "Data Modeling", "Star Schema", "Apache Airflow", "Single Source of Truth"],
    repo: `${ECOM_REPO_BASE}/02_unified_sales_fact_and_bi_suite`,
  },
  {
    id: "03_unified_inventory_and_supply_chain",
    step: "03",
    stage: "Inventory & Supply Chain",
    kind: "Production",
    title: "Unified Inventory Fact, True In-Stock ADS & Multi-Org Supply Chain BI",
    image: `${OVERVIEW_BASE}/03_unified_inventory_and_supply_chain.gif`,
    problem:
      "Inventory lived in 7+ siloed formats; naive 90-day ADS understated velocity on stocked-out hero SKUs; bloated XS/XXL hid broken M/L/XL core sizes; and multi-store/GT reporting risked cross-tenant data leaks.",
    solution:
      "06:30 IST Airflow → ClickHouse 92-col SKU × Facility inventory truth table joined with unified sales to compute True In-Stock ADS, Days of Health (DOH), M/L/XL size-set fill rate, 70-day factory Pre-PO triggers, and 5-org RBAC portals.",
    benefit: "Eliminated OOS velocity bias, caught ageing stock (>120d) early, and aligned warehouse-to-store replenishment.",
    details: [
      "Computes True In-Stock ADS (SUM(order_qty) / in-stock days) across 90d/30d/7d/MTD windows and explodes combo sales down to child-SKU unit consumption.",
      "Scores M/L/XL size-set fill rate (100% → 0%) across Current, +30D, and +90D horizons after netting open PO inwards, flagging Main Broken vs. All Broken styles.",
      "Segments SKU × Facility DOH (OOS to 200+d Over-Aged), flags >120d excess capital, and triggers 70-day factory + transit NOOS Pre-PO bookings.",
      "Rebalances 100+ Retail POS stores (<15d starved vs >110d excess) and serves 5 email/store-isolated RBAC portals.",
    ],
    metrics: [
      "92-Col Inventory Fact",
      "True In-Stock ADS",
      "70-Day Pre-PO Plan",
      "5-Org Email RBAC",
    ],
    tags: ["ClickHouse", "PostgreSQL", "Supply Chain BI", "Inventory Optimization", "RBAC", "Forecasting"],
    repo: `${ECOM_REPO_BASE}/03_unified_inventory_and_supply_chain`,
  },
  {
    id: "04_marketing_analytics_marketplace_ads_and_ga4_attribution",
    step: "04",
    stage: "Ads & GA4 Attribution",
    kind: "Production",
    title: "Marketplace Ads, GA4 BigQuery Funnels & Stock-Aware Attribution",
    image: `${OVERVIEW_BASE}/04_marketing_analytics_marketplace_ads_and_ga4_attribution.gif`,
    problem:
      "Marketplace ads used incompatible schemas & ASIN/FSN IDs, own-website GA4 funnels sat disconnected, and paid campaigns burned spend on <10-day low-stock SKUs.",
    solution:
      "Unified ClickHouse + GA4 BigQuery + Airflow platform mapping retail media spend onto internal SKUs with a <10d low-stock pause guard, paired with raw GA4 event funnels and 30-day First-Touch vs. Last-Click attribution.",
    benefit: "Optimized ROAS, TACoS, MER, and CAC while halting wasted ad spend on out-of-stock SKUs.",
    details: [
      "Harmonizes Amazon (SP/SB/SBV/SD), Flipkart, Myntra, and Quick-Commerce ad metrics mapped from ASIN/FSN/Style ID onto internal ERP SKUs.",
      "Crosses active ad spend against OMS revenue (Paid vs. Organic TACoS) and live warehouse DOH to alert on SKUs with <10 days cover or broken core sizes.",
      "Unnests raw GA4 BigQuery events_* (view_item → add_to_cart → begin_checkout → payment → purchase) via daily + 3×/day S3 Parquet syncs.",
      "Applies 30-day lookback attribution comparing First-Touch discovery vs. Last-Click closing alongside New/Repeat CAC and blended MER.",
    ],
    metrics: [
      "ROAS / TACoS / MER",
      "GA4 BigQuery Funnels",
      "30-Day Attribution",
      "<10d Low-Stock Guard",
    ],
    tags: ["Google BigQuery", "GA4", "ClickHouse", "Apache Airflow", "Marketing Attribution", "SQL"],
    repo: `${ECOM_REPO_BASE}/04_marketing_analytics_marketplace_ads_and_ga4_attribution`,
  },
  {
    id: "05_automated_daily_weekly_monthly_mis_email_suite",
    step: "05",
    stage: "Automated MIS",
    kind: "Production",
    title: "Automated Daily, Weekly & Monthly Omnichannel MIS Email Suite",
    image: `${OVERVIEW_BASE}/05_automated_daily_weekly_monthly_mis_email_suite.gif`,
    problem:
      "Analysts spent 80+ hrs/month manually stitching morning Excel trackers across 16 channels, delaying daily pricing, stock allocation, and C-Suite reviews.",
    solution:
      "Dependency-gated Airflow + ClickHouse + Python mailer dispatching white-background executive HTML email digests (7 AM / 8 AM D2C, 11 AM 16-channel Marketplaces, Monday WoW, Month-End CM1/CM2).",
    benefit: "Saved 80+ analyst hrs/month with timely morning inboxes showing MTD pacing, TACoS, CM1/CM2 margin & Drive drilldowns.",
    details: [
      "7 AM / 8 AM D2C MIS covers Gross MRP, Discount %, Net Sales, A2C/CVR funnel, PG Pass %, Prepaid/COD split, MER, CAC, and Contribution Margin (CM1/CM2).",
      "11 AM Marketplace MIS uses Airflow ExternalTaskSensors to gate Amazon, Flipkart, Myntra, Quick-Commerce, Beauty/GCC Marketplaces, POS & GT loads across all 16 channels.",
      "Tracks Yesterday, DoD %, 7D Avg, Last Month Avg, MTD Target Pacing %, Projected Month-End Run-Rate, Paid Media (ROAS/TACoS), and Stock Fill Rate.",
      "Renders inbox-ready tabular HTML summaries inline and links role-scoped Google Drive/CSV SKU drilldowns automatically.",
    ],
    metrics: [
      "80+ Hrs/Mo Saved",
      "16 Channels Unified",
      "7 AM · 8 AM · 11 AM SLAs",
      "CM1 / CM2 + MTD Pacing",
    ],
    tags: ["Python", "ClickHouse", "Apache Airflow", "MIS Automation", "CM1 / CM2", "HTML Email"],
    repo: `${ECOM_REPO_BASE}/05_automated_daily_weekly_monthly_mis_email_suite`,
  },
  {
    id: "06_data_observability_table_monitoring_and_alerting",
    step: "06",
    stage: "Observability & DQ",
    kind: "Production",
    title: "Data Observability, Table Monitoring & Dual-Track Alerting",
    image: `${OVERVIEW_BASE}/06_data_observability_table_monitoring_and_alerting.gif`,
    problem:
      "Silent empty portal exports, missed SFTPs, duplicate loads, and unrouted alerts corrupted downstream marts and eroded C-Suite trust in daily numbers.",
    solution:
      "Automated Control Tower governing 300+ tables across Freshness Lag (1h/3h/20h SLAs), Delete+Insert duplicacy audits (<0.15%), 3σ anomaly gates, MIS release blockers, and 2-track Account Manager vs. Engineer routing.",
    benefit: "Guaranteed timeliness, accuracy, and near-zero silent data discrepancies across dashboards and MIS emails.",
    details: [
      "Central config registry validates table contracts, MAX(date) lag SLAs (1h streaming, 3h SFTP, 20h batch), and composite ORDER BY grains.",
      "Runs SSH/SFTP arrival watchdogs, composite-key duplicacy probes, and >0.5% / 3σ source-to-warehouse parity checks before marts refresh.",
      "Track A routes portal/2FA OTP/missing-SFTP issues directly to Platform Account Managers for rapid recovery.",
      "Track B routes composite-key duplicates and SQL pipeline bugs directly to Data Engineers while pausing downstream marts/MIS.",
    ],
    metrics: [
      "300+ Tables Monitored",
      "Sub-15-Min Detection",
      "<0.15% Duplicacy Gate",
      "2-Track Alert Routing",
    ],
    tags: ["Data Observability", "Data Quality", "Grafana", "ClickHouse", "Anomaly Detection", "Airflow"],
    repo: `${ECOM_REPO_BASE}/06_data_observability_table_monitoring_and_alerting`,
  },
  {
    id: "07_enterprise_30_dashboard_powerbi_bi_suite",
    step: "07",
    stage: "Enterprise BI SSOT",
    kind: "Production",
    title: "C-Suite 30-Dashboard BI Hub & 1-Click Raw Data Exports",
    image: `${OVERVIEW_BASE}/07_enterprise_30_dashboard_powerbi_bi_suite.gif`,
    problem:
      "Teams lacked aligned KPIs and constantly requested manual CSV extracts whenever leadership wanted to inspect transaction- or SKU-level numbers behind a chart.",
    solution:
      "30 role-based Power BI & Apache Superset dashboards built on one governed SQL/DAX semantic layer — featuring chart-level insights, 5-stage decision storytelling, and 1-click .XLSX/.CSV raw data exports.",
    benefit: "Cut ad-hoc analyst requests by 70% and established a reusable C-Suite Single Source of Truth adopted across 3 E-Commerce brands.",
    details: [
      "Covers 9 Sales & Basket views (Executive WBR, Price Banding, Basket Adjacency, Returns/RTO, PG Success, On-Hold, Geo, Affiliates, Raw Dump).",
      "Covers 13 Marketing & Cohort views (Acquisition, GA4 Channel & Source/Medium, Creative Fatigue, CRM Attribution, RFM, M0–M6 Retention, 3σ Anomalies).",
      "Covers 8 Supply Chain, Operations & CS views (Inventory DOH, Courier SLA & EDD Breach, Ads vs Low-Stock <7 DOH, CS Ticket TAT & NPS).",
      "Pairs headline period deltas and chart-level diagnostic insights with 1-click .XLSX/.CSV raw downloads for full self-serve agility.",
    ],
    metrics: [
      "30 BI Dashboards",
      "70% Fewer Ad-Hoc Asks",
      "1-Click .XLSX/.CSV",
      "3 E-Com Brands SSOT",
    ],
    tags: ["Power BI", "DAX", "Apache Superset", "ClickHouse SQL", "Self-Serve BI", "SSOT"],
    repo: `${ECOM_REPO_BASE}/07_enterprise_30_dashboard_powerbi_bi_suite`,
  },
];
