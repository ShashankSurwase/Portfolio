import { EdTechProject } from "@/lib/edtech-projects";

export type StructuredProject = EdTechProject;

const ECOM_REPO_BASE = "https://github.com/ShashankSurwase/ECOM/tree/main";
const OVERVIEW_BASE = "/Portfolio/covers/ecom";

export const ECOM_PROJECTS: StructuredProject[] = [
  {
    id: "01_automated_omnichannel_data_engineering_platform",
    step: "01",
    stage: "Ingestion & Lakehouse",
    kind: "Production",
    title: "Automated Omnichannel Data Engineering & S3-to-ClickHouse Platform",
    image: `${OVERVIEW_BASE}/01_automated_omnichannel_data_engineering_platform.gif`,
    problem:
      "Ops & analytics teams spent 2–3+ hrs/day logging into 31+ portals (Amazon, Flipkart, Myntra, Blinkit, WMS, POS, GT), clearing 2FA OTPs, and chasing store files—delaying morning reviews past 10 AM.",
    solution:
      "130+ Apache Airflow DAGs, Playwright/Selenium + Gmail IMAP OTP bots, and 7 systemd FastAPI webhooks feeding an immutable AWS S3 (raw → cleaned Parquet) → ClickHouse lakehouse with Grafana lag & spike alerts.",
    benefit: "2–3+ hrs/day manual effort eliminated; <10:00 AM daily & <1-hr own-website freshness SLAs.",
    details: [
      "Unifies 31+ sources across Marketplaces, Quick-Commerce, D2C Websites, 7 real-time webhooks, Increff/Unicommerce WMS, ClickPost Logistics, 100+ EBO POS stores, GT DMS, and ERP.",
      "Playwright & Selenium bots paired with Gmail API/IMAP clear 2FA email OTPs, extract email report links, and run 2-phase scheduled ad downloads unattended.",
      "Always-on systemd FastAPI webhooks flush live website/chat events every 10k rows or 10 seconds to ClickHouse with Parquet replay fallback.",
      "Grafana monitors table MAX(timestamp) lag, base-table duplicacy, and rolling-average row spikes so engineers complete RCA before morning reports ship.",
    ],
    metrics: [
      "31+ Sources Unified",
      "130+ Airflow DAGs",
      "< 10:00 AM Daily SLA",
      "< 1 Hr Website Freshness",
      "7 Live Webhooks",
    ],
    tags: ["Python", "Apache Airflow", "AWS S3 Parquet", "ClickHouse", "Playwright / FastAPI", "Grafana"],
    repo: `${ECOM_REPO_BASE}/01_automated_omnichannel_data_engineering_platform`,
  },
  {
    id: "02_unified_sales_fact_and_bi_suite",
    step: "02",
    stage: "Sales Modeling",
    kind: "Production",
    title: "Unified Omnichannel Sales Fact, Order-Level Mart & BI Suite",
    image: `${OVERVIEW_BASE}/02_unified_sales_fact_and_bi_suite.gif`,
    problem:
      "Gathering sales across Marketplaces, D2C, Retail POS, and GT created conflicting revenue numbers across teams, while combo packs and missing SKU/geo maps hid true child-SKU item revenue.",
    solution:
      "Hourly incremental (10 * * * *) ClickHouse 129-col unified_sales_fact + order-level AOV view + 180-day hot slice splitting combo packs into child SKUs and powering all Sales, Ops, Marketing & Retention BI.",
    benefit: "One hourly Single Source of Truth reconciling Finance, Sales, Ops, and automated 8 AM/11 AM/6 PM MIS.",
    details: [
      "Unions Marketplaces (Amazon, Flipkart, Myntra, Ajio, OMS channels), D2C Website/App, 100+ EBO POS stores, and 100+ GT distributors into one canonical schema.",
      "Hourly Airflow DAG runs a 5–7 day incremental delete-insert delta capturing late deliveries, cancellations, RTOs, and returns without rebuilding history.",
      "Enriches every order line with L1–L6 Product Master, Combo Child-SKU revenue splits, Pincode City/Zone/Tier, New/Repeat order_rank, and UTM attribution.",
      "Powers unified_orders_summary (order-level AOV & price bands), sales_reporting_180d, executive Superset/Power BI views, and scheduled morning/evening MIS digests.",
    ],
    metrics: [
      "129-Col Sales Fact",
      "Hourly (10 * * * *) Sync",
      "Combo Child-SKU Split",
      "180-Day Hot Slice",
    ],
    tags: ["ClickHouse", "Apache Airflow", "Analytics Engineering", "SQL", "Apache Superset", "Python"],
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
      "Stock lived in 7+ siloed formats; naive 90-day ADS understated velocity on stocked-out hero SKUs; bloated XS/XXL hid broken M/L/XL core sizes; and store/GT views risked cross-tenant leaks.",
    solution:
      "06:30 IST Airflow → ClickHouse 92-col SKU × Facility inventory truth table computing True In-Stock ADS (36 channel-ADS cols), M/L/XL size-set fill rate, 70-day factory pre-PO triggers, and 5-org RBAC.",
    benefit: "Uncapped replenishment demand, early broken-size alerts, and zero cross-store/GT data leaks.",
    details: [
      "Computes True In-Stock ADS (SUM(order_qty) / in-stock days) over 90d/30d/7d/MTD windows and explodes combo sales down to child-SKU unit consumption.",
      "Scores M/L/XL > 5 size-set fill rate (100% → 0%) across Current, +30D, and +90D horizons after netting open PO inwards, flagging Main Broken vs. All Broken styles.",
      "Segments SKU × Facility DOH (OOS to 200+d Over-Aged), flags >120d excess capital, and triggers 70-day factory + transit NOOS Pre-PO bookings across M+1..M+3.",
      "Rebalances 100+ Retail POS stores (<15d starved vs >110d excess) and runs a 45-day GT burn pipeline across 5 email/store-isolated RBAC BI portals.",
    ],
    metrics: [
      "92-Col Inventory Fact",
      "True In-Stock ADS",
      "M/L/XL Fill-Rate Guard",
      "5-Org Email RBAC",
    ],
    tags: ["ClickHouse", "Apache Airflow", "Supply Chain BI", "Window Functions", "RBAC"],
    repo: `${ECOM_REPO_BASE}/03_unified_inventory_and_supply_chain`,
  },
  {
    id: "04_marketing_analytics_marketplace_ads_and_ga4_attribution",
    step: "04",
    stage: "Ads & GA4 Attribution",
    kind: "Production",
    title: "Unified Marketplace Ad Analytics, GA4 BigQuery Funnels & Attribution BI",
    image: `${OVERVIEW_BASE}/04_marketing_analytics_marketplace_ads_and_ga4_attribution.gif`,
    problem:
      "Marketplace ads used incompatible schemas & ASIN/FSN IDs, browser pixels starved top-of-funnel Meta discovery via last-click bias, and paid campaigns kept burning spend on <10-day low-stock SKUs.",
    solution:
      "Two-pillar ClickHouse + GA4 BigQuery + Airflow platform unifying marketplace retail media (ASIN/FSN → SKU + stock DOH guard) with raw GA4 BigQuery event funnels and 30-day First-Touch vs. Last-Click attribution.",
    benefit: "Stops ad waste on low-stock SKUs, reveals true TACoS/MER, and protects upper-funnel prospecting.",
    details: [
      "Harmonizes Amazon (SP/SB/SBV/SD), Flipkart (PLA/PCA), Myntra (PLA/Card), and Quick-Commerce ad metrics mapped from ASIN/FSN/Style ID to master ERP SKUs.",
      "Crosses active ad spend against OMS revenue (Paid vs. Organic TACoS) and live warehouse DOH to flag SKUs with <10 days cover or broken M/L/XL sizes.",
      "Unnests raw GA4 BigQuery events_* (view_item → add_to_cart → begin_checkout → payment → purchase) via daily + 3×/day S3 Parquet intraday syncs.",
      "Applies 30-day LEAD lookback attribution comparing First-Touch discovery vs. Last-Click closing alongside New/Repeat CAC and blended MER.",
    ],
    metrics: [
      "Ads × SKU × Stock Guard",
      "GA4 BigQuery Funnels",
      "30-Day Multi-Touch",
      "TACoS & MER Tracking",
    ],
    tags: ["Google BigQuery", "GA4", "ClickHouse", "Apache Airflow", "S3 Parquet", "Superset / Grafana"],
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
      "Analysts lost 80+ hrs/month manually stitching morning spreadsheets past 10:30 AM with conflicting numbers, zero MTD target pacing, and vanity Gross MRP instead of true CM1/CM2 margin.",
    solution:
      "Dependency-gated Airflow + ClickHouse + Python mailer dispatching white-background A4 executive email digests (7 AM / 8 AM D2C, 11 AM 16-channel Marketplaces, Monday WoW, Month-End CM1/CM2).",
    benefit: "80+ analyst hrs/month saved; every morning inbox delivers reconciled pacing, TACoS, CM2 & Drive links.",
    details: [
      "7 AM / 8 AM D2C MIS covers Gross MRP, Discount %, Net Sales, A2C/CVR funnel, PG Pass %, Prepaid/COD split, MER, CAC, and Contribution Margin (CM1/CM2).",
      "11 AM Marketplace MIS uses Airflow ExternalTaskSensors to gate Amazon, Flipkart, Myntra, Quick-Commerce, Noon, Nykaa, Ajio, POS & GT loads across all 16 channels.",
      "Tracks Yesterday, DoD %, 7D Avg, Last Month Avg, MTD Target Pacing %, Projected Month-End Run-Rate, Paid Media (ROAS/TACoS), and Stock Fill Rate.",
      "Renders inbox-ready A4 tabular HTML summaries inline and attaches role-scoped Google Drive/CSV SKU drilldowns automatically.",
    ],
    metrics: [
      "80+ Hrs/Mo Saved",
      "16 Channels Unified",
      "7 AM · 8 AM · 11 AM SLAs",
      "CM1 / CM2 + MTD Pacing",
    ],
    tags: ["Python", "ClickHouse", "Apache Airflow", "Google Sheets / Drive", "HTML Email MIS"],
    repo: `${ECOM_REPO_BASE}/05_automated_daily_weekly_monthly_mis_email_suite`,
  },
  {
    id: "06_data_observability_table_monitoring_and_alerting",
    step: "06",
    stage: "Observability & DQ",
    kind: "Production",
    title: "Data Observability, Raw Table Monitoring & Dual-Track Alerting",
    image: `${OVERVIEW_BASE}/06_data_observability_table_monitoring_and_alerting.gif`,
    problem:
      "Silent empty portal exports, missed SFTPs, Append duplicate inflation, and unrouted alerts corrupted downstream sales/ad marts and wasted hours bouncing tickets between ops and engineers.",
    solution:
      "Automated Control Tower governing 300+ raw, staging & mart tables across Freshness Lag (1h/3h/20h SLAs), Delete+Insert duplicacy audits, dependency gates, and 2-track Account Manager vs. Engineer routing.",
    benefit: "Sub-15-min outage detection, <0.15% duplicate rate, and zero corrupted MIS/BI refreshes.",
    details: [
      "Central config registry validates table contracts, MAX(date) lag SLAs (1h streaming, 3h SFTP, 20h batch), breakdown partitions, and ORDER BY grains.",
      "Runs SSH/SFTP file-arrival watchdogs, composite-key duplicacy probes, and >0.5% / 3σ source-to-warehouse parity checks before marts refresh.",
      "Track A routes portal/OTP/missing-SFTP vendor lags directly to Platform Account Managers for quick KAM/CSV recovery.",
      "Track B routes composite-key duplicates, Append overlaps, and SQL grain bugs directly to Data Analysts & Engineers while pausing broken downstream marts.",
    ],
    metrics: [
      "300+ Tables Governed",
      "Sub-15-Min Detection",
      "<0.15% Duplicacy Rate",
      "2-Track Alert Routing",
    ],
    tags: ["Grafana", "ClickHouse", "Python", "SFTP Watchdogs", "SMTP / Slack", "Data Observability"],
    repo: `${ECOM_REPO_BASE}/06_data_observability_table_monitoring_and_alerting`,
  },
  {
    id: "07_enterprise_30_dashboard_powerbi_bi_suite",
    step: "07",
    stage: "Enterprise BI",
    kind: "Production",
    title: "Enterprise 30-Dashboard BI & Power BI / Apache Superset Suite",
    image: `${OVERVIEW_BASE}/07_enterprise_30_dashboard_powerbi_bi_suite.gif`,
    problem:
      "Leadership, category, marketing, operations, and CS teams worked off separate ad-hoc spreadsheets with conflicting KPI definitions and endless analyst data-pull requests.",
    solution:
      "30-Dashboard Enterprise BI Control Tower on one governed SQL/DAX metric layer—featuring a 2-page A4 Exec Pack, 5-stage decision storytelling per board, and 1-click .XLSX/.CSV exports.",
    benefit: "70% fewer ad-hoc analyst requests; identical KPI truth across Sales, Marketing, Ops, Inventory & CS.",
    details: [
      "Covers 9 Sales & Basket views (Executive WBR, Price Banding, Jaccard Adjacency, Returns/RTO, PG Success, On-Hold, Geo, Affiliates, Raw Dump).",
      "Covers 13 Marketing & Cohort views (Acquisition, GA4 Channel & Source/Medium, CTR/Creative Fatigue, 0–60h CRM Attribution, RFM, M0–M6 Retention, 3σ Anomalies).",
      "Covers 8 Supply Chain, Operations & CS views (Inventory DOH, Post-Order Courier SLA & EDD Breach, Platform Ads vs Stock <7 DOH, CS Ticket TAT & NPS).",
      "Every chart pairs headline period deltas (WoW/MoM/YoY) and 2×2 action strips with 1-click raw Excel (.XLSX) exports.",
    ],
    metrics: [
      "30 Governed Dashboards",
      "2-Page A4 Exec Pack",
      "70% Fewer Ad-Hoc Asks",
      "1-Click .XLSX Export",
    ],
    tags: ["Power BI", "Apache Superset", "ClickHouse SQL", "DAX Semantic Layer", "RFM & Cohorts"],
    repo: `${ECOM_REPO_BASE}/07_enterprise_30_dashboard_powerbi_bi_suite`,
  },
];
