# Portfolio Component Architecture & Change History

> **Last Updated:** 2027-01-02  
> **Repository:** https://github.com/ShashankSurwase/Portfolio.git (`main` branch, latest `9feba44`)  
> **Live Site:** https://shashanksurwase.github.io/Portfolio/

---

## 1. Landing Page Component Map (`app/page.tsx`)

| Order | Component | Purpose | Key Content / State |
| :--- | :--- | :--- | :--- |
| 1 | [`FolioNav.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioNav.tsx) | Floating glass header navigation | Cyber-hex `SS` monogram logo + `Shashank Surwase` (`Data & Analytics Engineer`), nav links, GitHub/LinkedIn/Email/**Phone (`+91-8788851652` copy)**, `Resume` & `Let's Connect` (`#contact`) |
| 2 | [`FolioHero.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioHero.tsx) | Hero banner (fits 1st laptop viewport) | Ultra-wide 1884×756 single-render transparent RGBA pipeline ([`hero-unified-pipeline.webp`](file:///home/shashank/Career/portfolio-site/public/hero-unified-pipeline.webp) + [`HeroUnifiedArchitecture`](file:///home/shashank/Career/portfolio-site/components/folio/HeroDataCoreVisual.tsx)) with matching 3D horizontal conduits below unobstructed centered Hero copy |
| 3 | [`FolioStats.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioStats.tsx) | Compact animated telemetry KPI cards | 4 compact glass KPI cards (300+ tables, 131 pipelines, 50+ solar plants, 120+ hours saved) with shimmer hover & live status tags |
| 4 | [`FolioAbout.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioAbout.tsx) | About Me & philosophy | Enlarged circular glowing portrait (`profile.png`, no overlay badges) + motto, Engineering Data into Intelligence bio, and My Engineering Philosophy + goal card directly below |
| 5 | [`FolioJourney.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioJourney.tsx) | Career progression accordion | Delphi Analytics (5 roles, 2021–Present). *Note: Unstaged edits exist—preserve them.* |
| 6 | [`FolioProjects.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioProjects.tsx) | Deep-dive case studies | Multi-Client Ecommerce Platform, EdTech Analytics Suite, Solar EMS Platform |
| 7 | [`FolioSkills.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioSkills.tsx) | Categorized tech stack & portals | Clean tool tags + dedicated Marketplaces & Ingestion Portals UI/backend card |
| 8 | [`FolioCertifications.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioCertifications.tsx) | Upcoming & ongoing learning | Infinite right-to-left marquee ticker with 6 ongoing certificates |
| 9 | [`FolioContact.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioContact.tsx) | Reach out & profiles | Clean LinkedIn/GitHub profiles, Email & Phone with 1-click Copy button, Pune location pill |
| 10 | [`FolioFooter.tsx`](file:///home/shashank/Career/portfolio-site/components/folio/FolioFooter.tsx) | Footer | Copyright, tech stack credits, back to top |

---

## 2. Recent Change History Log (2027-01-02)

### `FolioNav.tsx` (Floating Glass Header + Phone + `Let's Connect`)
- **Cyber-Hex Monogram Logo**: Redesigned the top-left `SS` emblem as a glowing cyber-hexagon SVG (`ssLogoGrad`) with corner nodes alongside `Shashank Surwase` and `Data & Analytics Engineer`.
- **Navigation Spacing & CTAs**: Widened horizontal spacing across `About`, `Experience`, `Projects`, `Skills`, `Certifications`, and `Contact`. Added a 1-click copy `+91-8788851652` phone button next to GitHub, LinkedIn, and Email, plus a `Let's Connect` CTA (`#contact`) right after `Resume`.

### `FolioHero.tsx` & `HeroDataCoreVisual.tsx` (Ultra-Wide Single-Render Pipeline Hero)
- **Centered Copy**: Focused on *"Engineering Data Into Business Intelligence."* / *"Connected data. Easier work. Future-ready growth."* with `5+ Years Experience` badge, `What I do` (Data Engineering, Data Analytics, Automation & AI), `Why it matters` (`Today`, `Tomorrow`, `Always`), and closing line *"Connect once. Automate more. Grow further."*
- **Seamless 1884×756 Transparent RGBA Pipeline**: Built `public/hero-unified-pipeline.webp` (true transparent RGBA WebP calibrated to `#020617`) with matching 3D horizontal cyan-to-violet conduits sweeping cleanly below the unobstructed dark center (`max-w-[590px]`), paired with animated glowing telemetry packets (`1884×756` coordinates).

### `FolioStats.tsx` & `app/page.tsx` (One-Screen Landing Viewport + Compact KPI Cards)
- **Redesigned Telemetry Cards**: Replaced the flat joined strip with 4 compact glass KPI cards (`300+` Tables Monitored, `131` Automated Pipelines, `50+` Solar Plants Synced, `120+` Hours Saved Monthly) with inline live badges (`GOVERNED`, `PRODUCTION`, `CLOUD ETL`, `IMPACT`), hover shimmer sweeps, and animated counters.
- **Viewport Framing**: Wrapped `FolioHero` + `FolioStats` in `lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-between` so Home + Stats fit cleanly on the first screen.

### `FolioAbout.tsx` (Circular Portrait + Philosophy Card)
- **Portrait Shifted from Hero**: Moved `profile.png` from Hero into an enlarged circular glowing frame (`w-64 h-64 sm:w-80 sm:h-80 xl:w-[370px] xl:h-[370px]`) with rotating dashed orbital ring, hover tilt, no overlay badges, and motto quote below.
- **Streamlined Content**: Kept the clean 3-paragraph *Engineering Data into Intelligence* narrative + **My Engineering Philosophy** card (*"My goal is simple: Build intelligent data systems that turn information into impact."*). Removed the `What I Bring to the Table` section.

---

## 3. Earlier Change History Log (2026-10-01)

### `FolioAbout.tsx` (Major Redesign)
- **Executive Hook**: Added CFO quote: *"My measure of success isn't 'does the pipeline run?' — it's 'can the CFO defend this number in a board meeting?'"* and core belief in audit-grade data.
- **Removed IEC 61724 & Toned Down Solar**: Completely eliminated IEC 61724 references and balanced domain examples evenly across Ecommerce, EdTech, and Enterprise platforms.
- **Interactive 3-Tab Controller**:
  - **Tab 1: How I Think (Mental Models)**: Standards-First, Enablement > Handoff, Domain Before Stack, Reliability > Speed, Systems That Outlive Me.
  - **Tab 2: Patterns That Transfer**: Identity Resolution, Late-Arriving Data, Source of Truth Audit, Stakeholder Translation.
  - **Tab 3: How I Operate (Rigor)**: Go On-Site, Write to Think, Data Quality as a Product, Teach What I Build, Cost & Correctness Co-Optimized.
- **Beyond the Terminal**: Added 3 lightweight discipline cards (Marathon Discipline, The 2-Minute Rule, Hardware & Home Lab).

### `FolioSkills.tsx`
- **Marketplaces & Portals Card**: Added domain description highlighting merchant portal UI/backend navigation, report reconciliation, and automated ingestion.
- **Skill Badges**: Stripped all parenthetical counts (e.g. `(131 DAGs)`). Removed deprecated tools (`R`, `pandas`, `numpy`, `scikit-learn`, `bash/shell`) and added `Fast APIs` & `MIS in Reporting`.

### `FolioContact.tsx`
- **Profiles**: Removed raw URL strings (`linkedin.com/in/...` and `github.com/...`). Displays clean names (`Shashank Surwase`, `ShashankSurwase`) opening externally (`_blank`).
- **No Forced Redirects**: Removed `mailto:` and `tel:` auto-launches. Users can read and copy text with a 1-click **Copy** button showing visual `"Copied!"` green confirmation.
- **Pune Location Badge**: Redesigned into a prominent pill badge with an active green pulse dot: `🟢 Based in Pune, India · Available for Remote & Hybrid Roles`.

### `FolioCertifications.tsx`
- Added infinite rolling right-to-left ticker with 6 ongoing certificates (AWS Data Engineering, Google Data Analytics, dbt Fundamentals, Linux LFS101x, LLM Zoomcamp, AI Agents).

### `FolioHero.tsx`
- Added personal quote below the portrait photo:
  *“Debug your history, open-source what you learn, and keep deploying a better version of yourself.”*

---

## 4. How to Resume & Use This History in Next Sessions (Step-by-Step)

When starting a new session or prompting an AI assistant:

### Step 1: Provide Context Prompt
Say:
> *"Read `COMPONENT_HISTORY.md` in `portfolio-site/` and `SESSION_SUMMARY.md` in `Career/` to understand the current site architecture and recent changes before making updates."*

### Step 2: Component Verification Rule (Lightweight)
**CRITICAL:** NEVER run `npm run dev` or local Next.js background dev servers (they cause 100% RAM lockup and thermal freeze).
Instead, verify any code edit using:
```bash
cd /home/shashank/Career/portfolio-site
npx tsc --noEmit
```

### Step 3: Git & Deployment Rule
1. Check git status to see modified files:
   ```bash
   git status
   ```
2. **DO NOT** stage `components/folio/FolioJourney.tsx` (it contains pre-existing unstaged client confidentiality edits).
3. Stage only the targeted files:
   ```bash
   git add components/folio/<ModifiedComponent>.tsx
   git commit -m "feat/fix: <clear description>"
   git push origin main
   ```
4. Remote GitHub Actions automatically triggers and deploys to GitHub Pages in ~40 seconds:
   - Monitor via:
     `curl -s -H "Authorization: token <PAT>" "https://api.github.com/repos/ShashankSurwase/Portfolio/actions/runs?per_page=1"`
   - Live URL: `https://shashanksurwase.github.io/Portfolio/`

### Step 4: Confidentiality Standing Rule
- **Never** expose real client company names (use industry descriptors: *D2C Apparel Brand*, *K-Beauty Brand*, *Coaching Institutes*, *Solar IPP*). Public marketplace channels (*Amazon*, *Flipkart*, *Shopify*, *Myntra*) are safe to name.
