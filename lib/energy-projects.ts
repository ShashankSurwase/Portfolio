import { EdTechProject } from "@/lib/edtech-projects";

export type EnergyProject = EdTechProject;

const ENERGY_REPO_BASE = "https://github.com/ShashankSurwase/Energy";
const COVER_BASE = "/Portfolio/covers";

export const ENERGY_PROJECTS: EnergyProject[] = [
  {
    id: "energy_iot_ingestion_pipeline",
    step: "01",
    stage: "SFTP & Lambda ETL",
    kind: "Production",
    title: "Solar Datalogger Telemetry Pipeline (SFTP → AWS S3 → AWS Lambda)",
    image: `${COVER_BASE}/energy_iot_ingestion_pipeline.svg`,
    problem:
      "50+ solar plants across India (~250 inverters) continuously push heterogeneous datalogger files over SFTP with inconsistent register formats, timestamp anomalies, and raw file loss risk.",
    solution:
      "Automated SFTP ingestion archiving raw files in AWS S3 alongside event-driven AWS Lambda parsers that clean, validate, and standardize multi-format inverter telemetry into canonical schemas.",
    benefit: "Reliable, zero-manual telemetry collection across ~250 inverters with full raw S3 audit backups.",
    details: [
      "Synced 5-minute datalogger telemetry for 50+ distributed solar plants (~250 inverters) across India via dedicated plant SFTP landing paths.",
      "Built AWS Lambda functions triggered on S3 arrival to archive untouched raw files before parsing and standardizing variable-format inverter logs.",
      "Implemented timestamp bounds validation and error routing so corrupt or malformed datalogger records are quarantined without blocking live ingestion.",
      "Standardized heterogeneous inverter & device register mappings into one uniform tabular output ready for cloud warehousing.",
    ],
    metrics: [
      "50+ Solar Plants",
      "~250 Inverters Synced",
      "SFTP → AWS S3",
      "AWS Lambda Parsing",
    ],
    tags: ["Python", "AWS SFTP", "AWS S3", "AWS Lambda", "IoT Telemetry"],
    repo: ENERGY_REPO_BASE,
  },
  {
    id: "energy_historic_data_backfill",
    step: "02",
    stage: "Redshift Schema",
    kind: "Production",
    title: "Amazon Redshift Auto-Copy & Warehouse Schema Maintenance",
    image: `${COVER_BASE}/energy_historic_data_backfill.svg`,
    problem:
      "Loading continuous 5-minute inverter telemetry across 50+ plants requires clean relational warehouse schemas, safe metadata UPSERTs, and connectionless cloud ingestion that won't degrade over time.",
    solution:
      "Configured AWS Redshift Auto-Copy jobs paired with purpose-built Redshift table schemas, device/plant mapping tables, and incremental maintenance routines.",
    benefit: "Zero persistent DB connection bottlenecks and consistently maintained warehouse schemas as new plants onboard.",
    details: [
      "Set up continuous Amazon Redshift Auto-Copy pipelines loading processed S3 telemetry without managing brittle persistent database connections.",
      "Designed core Redshift schemas covering telemetry landing tables, plant metadata, and inverter/device register definitions.",
      "Replaced destructive DELETE + INSERT definition reloads with safe UPSERT patterns preserving curated operational device mappings.",
      "Maintained database schemas, indexes/sort keys, and incremental load watermarks across ongoing plant additions and telemetry growth.",
    ],
    metrics: [
      "Redshift Auto-Copy",
      "Schema Design & Maint.",
      "Safe UPSERT Logic",
      "50+ Plant Coverage",
    ],
    tags: ["Amazon Redshift", "Auto-Copy", "SQL", "Schema Architecture", "AWS IAM"],
    repo: ENERGY_REPO_BASE,
  },
  {
    id: "energy_operations_automation",
    step: "03",
    stage: "Billing Schema",
    kind: "Production",
    title: "Solar Generation Aggregation & Billing Schema Design",
    image: `${COVER_BASE}/energy_operations_automation.svg`,
    problem:
      "Finance and operations needed standardized, auditable plant generation and tariff billing tables derived cleanly from raw ~250-inverter telemetry.",
    solution:
      "Designed SQL-driven generation aggregation tables and structured billing schemas in Amazon Redshift linking processed inverter output with per-plant tariff rates.",
    benefit: "Replaced fragile spreadsheet billing calculations with reliable, traceable warehouse billing logic.",
    details: [
      "Designed warehouse billing schemas joining aggregated plant-level generation output with configurable plant tariff structures.",
      "Built reusable SQL aggregation queries transforming 5-minute inverter telemetry into clean billing-period summaries per plant.",
      "Maintained schema integrity and row-level auditability so generated billing datasets reconcile directly back to raw datalogger telemetry.",
      "Collaborated with domain stakeholders to align Redshift table definitions and output schemas with monthly billing workflows.",
    ],
    metrics: [
      "Billing Schema Design",
      "SQL Aggregation Logic",
      "Audit-Ready Tables",
      "Per-Plant Tariff Join",
    ],
    tags: ["SQL", "Amazon Redshift", "Database Design", "Billing Logic", "Data Engineering"],
    repo: ENERGY_REPO_BASE,
  },
];
