export interface EdTechProject {
  id: string;
  step: string;
  stage: string;
  kind: "Production" | "AI R&D";
  title: string;
  image: string;
  problem: string;
  solution: string;
  benefit: string;
  details: string[];
  metrics: string[];
  tags: string[];
  repo: string;
}

const EDTECH_REPO_BASE = "https://github.com/ShashankSurwase/EdTech/tree/main";
const OVERVIEW_BASE = "/Portfolio/covers/edtech";

export const EDTECH_PROJECTS: EdTechProject[] = [
  {
    id: "01_multi_source_student_etl_platform",
    step: "01",
    stage: "Ingestion",
    kind: "Production",
    title: "Multi-Source Student Data ETL & Monitoring Platform",
    image: `${OVERVIEW_BASE}/01_multi_source_student_etl_platform.gif`,
    problem:
      "7 disconnected sources (ERP/CRM portal, Drive OMR dumps, Google Sheets, LMS API, RFID/IoT) and 15-year Excel archives required 30–40 hrs/week of manual stitching at ~80% accuracy.",
    solution:
      "Automated Python connectors orchestrated by Apache Airflow into 70+ PostgreSQL tables and 15+ analytical Views/MVs, guarded by Grafana lag dashboards and Slack/Email DQ alerts.",
    benefit: "30–40 hrs/week manual work eliminated; data trust lifted from ~80% to 99%+.",
    details: [
      "Extracts Grades 8–10 portal marks, admissions, batches, and attendance alongside Grades 11–12 Drive OMR dumps, Google Sheets configs, LMS REST APIs, and RFID gate logs.",
      "Crash-safe checkpoint resumption continues long portal/API pulls from the exact point of failure.",
      "Apache Airflow schedules incremental indexed upserts and triggers immediate email alerts on any DAG failure.",
      "Grafana tracks final-table lag and sync timestamps while a scheduled Airflow DQ DAG flags duplicates or discrepancies to Slack & Email for fast Data Team RCA.",
    ],
    metrics: [
      "7 Sources Automated",
      "70+ PostgreSQL Tables",
      "15+ Views & MVs",
      "80% → 99%+ Accuracy",
      "30–40 Hrs/Wk Saved",
    ],
    tags: ["Python", "Apache Airflow", "PostgreSQL", "Grafana", "Slack & Email Alerts"],
    repo: `${EDTECH_REPO_BASE}/01_multi_source_student_etl_platform`,
  },
  {
    id: "02_automated_omr_evaluation_engine",
    step: "02",
    stage: "Scoring",
    kind: "Production",
    title: "Automated OMR Exam Evaluation & Result Delivery Engine",
    image: `${OVERVIEW_BASE}/02_automated_omr_evaluation_engine.gif`,
    problem:
      "Grades 11–12 OMR bubble-sheet scoring, negative marking, BONUS/CANCELLED rules, and multi-batch ranking took 1–2 days (up to 10+ days for full ranked collation) after scanning.",
    solution:
      "15-minute Airflow Drive metadata sync triggers a Python OMR scoring engine that writes PostgreSQL test marts and exports structured Excel results to Drive with automated DTP alerts.",
    benefit: "Result turnaround cut from 1–2 days to ~30 minutes post-scan upload.",
    details: [
      "Incremental Drive metadata scan detects only newly uploaded or updated batch-year OMR Excels paired with Test ID and cutoff configs from Google Sheets.",
      "Standardizes Correct, Incorrect, Blank, BONUS, and CANCELLED rules plus percentages, percentiles, and Test/Batch rankings in one run.",
      "Outputs both PostgreSQL Raw Answer & Performance tables and formatted Drive Excels organized by Test → Batch → Student ID.",
      "Notifies DTP & Faculty with overall batch Correct/Incorrect %, Test Avg, and Top/Bottom Performer metrics before paper-solving classes.",
    ],
    metrics: [
      "15-Min Drive Sync",
      "1–2 Days → ~30 Min",
      "Standardized Edge Rules",
      "Dual DB + Excel Output",
    ],
    tags: ["Python", "Apache Airflow", "PostgreSQL", "Google Drive", "Google Sheets"],
    repo: `${EDTECH_REPO_BASE}/02_automated_omr_evaluation_engine`,
  },
  {
    id: "03_iot_rfid_attendance_reconciliation",
    step: "03",
    stage: "Operations",
    kind: "Production",
    title: "3-Source Attendance Reconciliation & Automated Absentee Alerting",
    image: `${OVERVIEW_BASE}/03_iot_rfid_attendance_reconciliation.gif`,
    problem:
      "Biometric/RFID gate punches, faculty lecture sheets, and mentor leave registers lived separately—hiding bunking, proxy entries, and uninformed absences until days later.",
    solution:
      "15-minute Python + PostgreSQL reconciliation engine cross-validates all 3 sources to drive 1-hour biometric alerts, 2× daily mentor checks, verified calling lists, and EOD parent digests.",
    benefit: "1-hour student safety alerts to parents and zero wasted calls on approved leaves.",
    details: [
      "Reconciles Biometric/RFID gate hardware (campus, tests, sessions, events), Faculty Portal/Drive lecture sheets, and Class Mentor advance-leave registers.",
      "Applies late-mark tagging and updates Unified Attendance & Absentee Reconciliation SQL views every 15 minutes.",
      "Sends automated biometric & late-mark notifications within 1 hour of punching plus an end-of-day combined parent summary.",
      "Routes missed-class lists to Mentors/Faculty twice daily and isolates genuine uninformed absentees for the Calling Team.",
    ],
    metrics: [
      "3 Sources Reconciled",
      "Every 15-Min Sync",
      "≤1 Hr Biometric Alerts",
      "EOD Parent Digest",
    ],
    tags: ["Python", "Apache Airflow", "PostgreSQL", "Biometric / RFID", "Automated Alerts"],
    repo: `${EDTECH_REPO_BASE}/03_iot_rfid_attendance_reconciliation`,
  },
  {
    id: "04_automated_dq_checkpoints_and_alerts",
    step: "04",
    stage: "Quality Gate",
    kind: "Production",
    title: "Pre-Report PostgreSQL Checkpoints, Slack QA & Green Signal Gate",
    image: `${OVERVIEW_BASE}/04_automated_dq_checkpoints_and_alerts.gif`,
    problem:
      "Without automated validation between PostgreSQL layers and reporting DAGs, duplicate keys, sync lag, or mismatched MView counts could silently reach executive MIS and parent PDFs.",
    solution:
      "15-minute Python schema & data checkpoint gate checks Raw Tables → Views → MViews → Final Datasets, posting Slack QA reports on failure or emitting a DAG GREEN Signal on pass.",
    benefit: "Blocks unvalidated numbers from reaching reports and accelerates Data Team RCA.",
    details: [
      "Verifies Schema Checkpoints (columns, primary keys, indexes, zero duplicates, non-null contracts) across all PostgreSQL warehouse layers.",
      "Verifies Data Checkpoints (fresh row updates, sync lag timestamps, batch totals, and cross-layer count matching).",
      "Posts structured Slack reports (#pipeline-qa-alerts) naming the exact failing table, view, or MView and holds downstream DAGs.",
      "Unlocks MIS emails, PDF scorecards, and BI refreshes via Airflow DAG interdependency only after receiving the GREEN Signal.",
    ],
    metrics: [
      "Every 15-Min Gate",
      "Schema + Data Checks",
      "Slack QA Triage",
      "GREEN Signal Control",
    ],
    tags: ["PostgreSQL", "Python", "Apache Airflow", "Slack API", "Data Observability"],
    repo: `${EDTECH_REPO_BASE}/04_automated_dq_checkpoints_and_alerts`,
  },
  {
    id: "05_automated_pdf_scoresheet_reporting",
    step: "05",
    stage: "Print Output",
    kind: "Production",
    title: "Automated PDF Scoresheet, TBR, TPR & MSR Suite",
    image: `${OVERVIEW_BASE}/05_automated_pdf_scoresheet_reporting.gif`,
    problem:
      "Compiling physical hardcopy reports (8-test TPR cards, batch TBR diagnostics, Scoresheets, and LMS MSR reports) for weekly and 15-day family sessions took 2 staff members 2–3 days.",
    solution:
      "Google-Sheet-controlled Airflow + Python PDF pipeline reads directly from the PostgreSQL performance mart, uploads print-ready PDFs to Drive, and emails DTP to print & sort.",
    benefit: "2–3 days of manual formatting cut to ~30 minutes with 100% BI-to-print consistency.",
    details: [
      "Reads from the exact same PostgreSQL Student ID × Test ID final performance dataset used by live Grafana dashboards.",
      "DTP selects tests and formats in a control Google Sheet; 15-min metadata sync and hourly PDF DAGs generate fixed printable layouts.",
      "Produces 4 standardized formats: 8-test TPR progress cards, batch TBR EMD diagnostics, Top/Bottom-5 Scoresheets, and LMS MSR summaries.",
      "Saves PDFs into batch-year Drive folders, updates Sheet status, and sends an automated completion email to DTP for direct printing.",
    ],
    metrics: [
      "2–3 Days → ~30 Min",
      "90+ TBRs & 30+ TPRs",
      "Up to 8 Tests / TPR",
      "Closed-Loop DTP Alert",
    ],
    tags: ["Python", "PostgreSQL", "Apache Airflow", "Google Sheets", "Google Drive"],
    repo: `${EDTECH_REPO_BASE}/05_automated_pdf_scoresheet_reporting`,
  },
  {
    id: "06_unified_edtech_bi_dashboards",
    step: "06",
    stage: "Role BI",
    kind: "Production",
    title: "Unified EdTech Analytics & Decision Dashboards Suite (Grafana)",
    image: `${OVERVIEW_BASE}/06_unified_edtech_bi_dashboards.gif`,
    problem:
      "Stakeholders faced ~1-month lag spotting weak chapters, unstructured PTM reviews, manual post-test question tallying, subjective faculty appraisals, and guesswork in centre expansion.",
    solution:
      "6 role-aware Grafana decision dashboards on PostgreSQL (95+ KPIs) pairing live metrics with color thresholds and plain-English 'How to Read & Decide' playbooks.",
    benefit: "Chapter intervention cut from ~1 month to same week across all 6 stakeholder teams.",
    details: [
      "1. Student & Parent PTM 360°: YoY 8th→10th trajectory, 4-source attendance, HW completion, topic SWOT & DESC PTM history.",
      "2. Faculty Test & Question Analytics: 7-Tier Cutoff Ruler (Min→Max), batch box plots, Q01–Q30 EMD map & 7 diagnostic tables.",
      "3. Subject & Chapter Priority: (70 - Median%) × Students queue, Batch × Topic heatmap & 4-band remedial rosters.",
      "4. Segmentation & Retention + 5. Faculty Appraisal + 6. Executive Growth: Post-Diwali lock-in, Board/IIT prediction, MoM faculty uplift, school ROI & 3-centre capacity.",
    ],
    metrics: [
      "6 Role-Based Suites",
      "95+ Unified KPIs",
      "1 Mo → Same-Week Action",
      "Row-Level Isolation",
    ],
    tags: ["Grafana", "PostgreSQL SQL", "Window Functions", "Geomap", "Role-Based Access"],
    repo: `${EDTECH_REPO_BASE}/06_unified_edtech_bi_dashboards`,
  },
  {
    id: "07_student_parent_analytics_portal",
    step: "07",
    stage: "Families Portal",
    kind: "Production",
    title: "Student & Parent Analytics Portal + Diagnostic PDF Reports",
    image: `${OVERVIEW_BASE}/07_student_parent_analytics_portal.gif`,
    problem:
      "Raw BI logins and multi-filter charts overwhelmed students and parents—delaying weekly home follow-up on marks, attendance, homework deadlines, and missed tests.",
    solution:
      "Built via AI-assisted vibe coding as a branded Android & iOS web portal with per-student login, 500-pt habit gamification, dual-ring attendance, HW deadline modals, SWOT, and 1-click 7-KPI & 9-chapter diagnostic PDFs.",
    benefit: "Enables 5-minute weekly parent check-ins and clear subtopic study action plans.",
    details: [
      "Designed and shipped rapidly via AI-assisted vibe coding with per-student authentication isolating personal ranks, marks, and faculty noticeboard alerts.",
      "500-point Reward meter and Leaderboard reward attendance, homework discipline, and progress—not just top scores.",
      "Surfaces dual-ring attendance, red Missed Tests tracker, 'View Details' homework deadline popups, batch slider, and subject spider radar.",
      "1-click downloadable 7-KPI Assessment & 2-page Chapter Mastery Action Plan PDFs pinpoint exact formula/calculation/step gaps.",
    ],
    metrics: [
      "Android + iOS App",
      "AI Vibe-Coded Build",
      "500-Pt Habit Meter",
      "1-Click Diagnostic PDFs",
    ],
    tags: ["AI Vibe Coding", "Web & Mobile App", "PostgreSQL", "Per-Student Auth", "Diagnostic PDFs"],
    repo: `${EDTECH_REPO_BASE}/07_student_parent_analytics_portal`,
  },
  {
    id: "08_centralized_question_bank_and_swot_papers",
    step: "08",
    stage: "Question Bank",
    kind: "Production",
    title: "Centralized Question Bank & SWOT-Based Question Paper Generator",
    image: `${OVERVIEW_BASE}/08_centralized_question_bank_and_swot_papers.gif`,
    problem:
      "Teachers manually searched textbooks for exams, test series, and homework while students practiced from identical generic sheets regardless of their strong or weak chapters.",
    solution:
      "Centralized PostgreSQL Q-Bank (3,000+ DTP AI-scan seed + ~50 new Qs/subj/wk via HOD-governed Sheet & Airflow PK sync) powering exams, HW, and EOD personalized SWOT PDFs.",
    benefit: "4-way academic reuse + automated difficulty-calibrated SWOT practice per student.",
    details: [
      "Seeded with 3,000+ State/CBSE/NCERT board questions via DTP + AI scan, then enriched weekly by Subject Mentors on ongoing chapters.",
      "Pre-validated Google Sheet with Subject HOD edit control syncs mid-week via Airflow incremental Primary-Key upserts with zero duplicates.",
      "EOD Airflow gate checks fresh test marks and classifies topics into Threats (≤50%), Improve (50–70%), Opportunities (70–90%), and Strengths (>90%).",
      "Renders watermarked, password-protected A4 practice PDFs with LaTeX-to-Unicode math onto Drive, linked on the Student Portal for mentor review.",
    ],
    metrics: [
      "3,000+ Base Seed",
      "~50 Qs / Subj / Wk",
      "Mid-Week Airflow PK Sync",
      "4-Way Bank Reuse",
    ],
    tags: ["PostgreSQL", "Apache Airflow", "Python", "Google Sheets", "Password PDF"],
    repo: `${EDTECH_REPO_BASE}/08_centralized_question_bank_and_swot_papers`,
  },
  {
    id: "09_marketing_admissions_funnel_analytics",
    step: "09",
    stage: "Admissions Growth",
    kind: "Production",
    title: "Marketing & Admissions Funnel Analytics",
    image: `${OVERVIEW_BASE}/09_marketing_admissions_funnel_analytics.gif`,
    problem:
      "Walk-ins, school telecalling, and fee balances lived in spreadsheets and WhatsApp—blocking live conversion tracking, counsellor SLAs, same-session YoY pacing, and catchment ROI.",
    solution:
      "Dual-approval Admissions CRM + GCP geocoding across ~15 feeder schools feeding a live 2-page Grafana suite and automated 9:00 AM / 2:00 PM 1-page executive MIS.",
    benefit: "Honest 1-count funnel, proactive seat/fee control & geo-targeted ads/calling.",
    details: [
      "Unifies reception QR/tablet walk-ins and batch-allocated school outcalling with named counsellor ownership and append-only audit trails.",
      "Two-person dual-control gates prevent unapproved mid-form admissions or auto write-offs from inflating conversion counts.",
      "Grafana Page 1 tracks live 'Today · Till Last 1 Hr' MIS, 1-count funnel + loss reasons, 3-session YoY pace, and Class Seat Utilization %.",
      "Page 2 drills into counsellor SLAs, branch fee balances, GCP-geocoded catchment map, and 15 feeder schools; 9 AM / 2 PM MIS ships via Email & Slack.",
    ],
    metrics: [
      "2-Page Live Grafana",
      "~15 Schools Geocoded",
      "9 AM & 2 PM Daily MIS",
      "Dual-Control CRM",
    ],
    tags: ["Python", "Apache Airflow", "Grafana Geomap", "GCP Geocoding", "Slack & Email MIS"],
    repo: `${EDTECH_REPO_BASE}/09_marketing_admissions_funnel_analytics`,
  },
  {
    id: "10_rd_classroom_ai_behavior_monitoring",
    step: "10",
    stage: "AI R&D · Classroom",
    kind: "AI R&D",
    title: "R&D: Classroom AI Camera Behavior & Live Comprehension",
    image: `${OVERVIEW_BASE}/10_rd_classroom_ai_behavior_monitoring.gif`,
    problem:
      "Exam marks lag behind classroom confusion, and shy students in 40–60 student batches rarely raise their hand when they fail to follow a concept mid-lecture.",
    solution:
      "Privacy-first Edge Vision-AI architecture computing 15-minute batch comprehension % and wearable faculty haptic cues on local hardware with zero raw video stored.",
    benefit: "Real-time mid-lecture pacing cues + private Mentor/HOD follow-up for shy learners.",
    details: [
      "Edge GPU processes classroom expression, gaze, and head-pose in RAM and discards frames immediately for DPDP minor-consent compliance.",
      "Triggers subtle wearable smartwatch vibration alerts when batch confusion crosses threshold plus every-15-min comprehension % summaries.",
      "Captures silent confusion cues from hesitant learners without disrupting class flow.",
      "Routes post-lecture topic comprehension reports to Faculty, Mentors, and Subject HODs while evaluating 5 hardware/privacy blockers.",
    ],
    metrics: [
      "Edge-Only (0 Video Saved)",
      "15-Min Live Cues",
      "Wearable Haptic Alert",
      "DPDP Consent Ready",
    ],
    tags: ["Edge Vision-AI", "OpenCV", "YOLO-Pose", "MediaPipe", "FastAPI & PostgreSQL"],
    repo: `${EDTECH_REPO_BASE}/10_rd_classroom_ai_behavior_monitoring`,
  },
  {
    id: "11_rd_ai_ocr_subjective_paper_grading",
    step: "11",
    stage: "AI R&D · Grading",
    kind: "AI R&D",
    title: "R&D: AI-OCR Handwritten Subjective Paper Checking & Grading",
    image: `${OVERVIEW_BASE}/11_rd_ai_ocr_subjective_paper_grading.gif`,
    problem:
      "Grades 8–10 handwritten theory papers with math derivations and diagrams take 4+ days to check and compile manually before feedback reaches students.",
    solution:
      "Working Mistral OCR + Pixtral-12B Streamlit POC, inline diagram fetching, point-wise partial-mark JSON rubrics, and a <0.85 confidence human-in-the-loop teacher review gate.",
    benefit: "Mapped 6 core production blockers & vendor scorecard targeting 4+ days → <12 hrs.",
    details: [
      "Built a Streamlit POC integrating mistral-ocr-latest and pixtral-12b-latest to parse handwritten math and descriptive scripts into Markdown + JSON.",
      "Verified inline base64 extraction of geometry/science diagrams alongside text and designed point-wise step-rubric JSON schemas.",
      "Documented 6 real production stuck points (struck-out work, diagram grading vs fetching, partial-mark drift, out-of-order pages, cost, parent auditability).",
      "Defined a vendor evaluation scorecard and <0.85 confidence side-by-side teacher verification queue feeding PostgreSQL Subjective SWOT.",
    ],
    metrics: [
      "Mistral OCR + Pixtral POC",
      "Diagram Extraction Tested",
      "6 Core Blockers Mapped",
      "Target: 4+ Days → <12 Hrs",
    ],
    tags: ["Mistral OCR", "Pixtral-12B", "Vision-LLM", "Streamlit POC", "PostgreSQL"],
    repo: `${EDTECH_REPO_BASE}/11_rd_ai_ocr_subjective_paper_grading`,
  },
];
