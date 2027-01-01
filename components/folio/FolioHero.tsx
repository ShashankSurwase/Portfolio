"use client";
import { useState } from "react";
import { ArrowRight, Mail, Download, GraduationCap, Sparkles, Database, Activity } from "lucide-react";
import { PROFILE } from "@/lib/profile";

// Site is served under /Portfolio (see next.config.ts basePath); static assets need the prefix.
const BASE = "/Portfolio";

function LinkedInIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.2 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.65.24 2.87.12 3.17.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.81 1.09.81 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.22.68.83.56A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

const SOCIALS = [
  { icon: LinkedInIcon, label: "LinkedIn", href: PROFILE.linkedinHref },
  { icon: GithubIcon, label: "GitHub", href: PROFILE.githubHref },
  { icon: Mail, label: "Email", href: PROFILE.emailHref },
];

export default function FolioHero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section id="top" className="pt-28 pb-12 sm:pt-36 sm:pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14 items-center">
        <div className="min-w-0">
          {/* Glowing pill badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-semibold tracking-wide mb-4"
            style={{
              background: "var(--fo-accent-soft)",
              border: "1px solid var(--fo-border-strong)",
              color: "var(--fo-accent)",
              boxShadow: "0 0 20px rgba(56, 189, 248, 0.18)",
            }}
          >
            <Sparkles size={13} />
            <span className="mono">{PROFILE.title}</span>
          </div>

          <p className="text-[15.5px] font-medium fo-muted">Hello, I&apos;m</p>
          <h1 className="mt-1 text-[38px] sm:text-[56px] leading-[1.08] font-bold break-words">
            <span className="fo-ink">{PROFILE.name}</span>
          </h1>
          <p className="mt-2.5 text-[20px] sm:text-[26px] font-bold fo-gradient-text leading-snug">
            Engineering Data Into Business Intelligence.
          </p>

          <div className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] max-w-2xl space-y-4 fo-body">
            <p>
              I engineer complete data systems — pipelines, warehouses, dashboards, and automation — that businesses run on every day.
            </p>

            <div>
              <p>
                Over 5+ years as the lead data engineer inside a consultancy, I&apos;ve architected the full stack for <strong className="fo-ink">6 client companies across 3 industries</strong>:
              </p>
              <ul className="mt-2.5 space-y-2 pl-1 text-[14.5px] sm:text-[15.5px]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--fo-accent)", boxShadow: "0 0 8px var(--fo-accent)" }} />
                  <span>
                    <strong className="fo-ink">Multi-brand ecommerce platform (3 companies)</strong> → 300+ tables migrated &amp; governed, <strong className="fo-ink">C-Suite SSOT &amp; 80+ hrs/mo MIS saved</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                  <span>
                    <strong className="fo-ink">EdTech analytics &amp; AI app suite (2 clients)</strong> → 3,000+ students/yr, <strong className="fo-ink">30–40 hrs/wk saved, ~30-min OMR &amp; AI-built portal</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#fbbf24", boxShadow: "0 0 8px #fbbf24" }} />
                  <span>
                    <strong className="fo-ink">Solar IoT data engineering</strong> → 50+ plants (~250 inverters), <strong className="fo-ink">SFTP, AWS Lambda &amp; Redshift Auto-Copy + billing schema</strong>
                  </span>
                </li>
              </ul>
            </div>

            <p className="text-[14px] sm:text-[14.5px] pt-0.5 leading-[1.6] fo-muted">
              I own the lifecycle end-to-end: <span className="fo-ink font-medium">on-site client discovery → architecture → Airflow/ClickHouse/Redshift engineering → BI deployment → SLA monitoring → team onboarding</span>.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="fo-btn !rounded-full">
              Explore Projects <ArrowRight size={15} />
            </a>
            <a href={PROFILE.resumeHref} target="_blank" rel="noopener noreferrer" className="fo-btn-light !rounded-full">
              <Download size={15} /> Resume
            </a>
            <a href="#contact" className="fo-navlink inline-flex items-center gap-1.5 text-[14.5px] font-semibold">
              Let&apos;s Connect <ArrowRight size={14} />
            </a>
          </div>

          {/* Social icons */}
          <div className="mt-7 flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full transition-all hover:border-[var(--fo-accent)] hover:text-[var(--fo-accent)] hover:shadow-[0_0_20px_rgba(56,189,248,0.28)]"
                style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)", color: "var(--fo-ink)" }}
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>

          {/* Education */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] fo-muted mono">
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={15} style={{ color: "var(--fo-accent)" }} /> PG-DBDA, C-DAC Pune
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={15} style={{ color: "var(--fo-accent)" }} /> B.E. Electronics, MIT Pune
            </span>
          </div>
        </div>

        {/* Right Column: Glowing Halo Frame around Portrait + Telemetry Badges + Quote */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="w-full max-w-[390px] mx-auto lg:mx-0 lg:ml-auto flex flex-col items-center relative"
        >
          {/* Ambient neon halo behind photo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl blur-2xl opacity-55 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 30% 25%, rgba(56, 189, 248, 0.35), rgba(37, 99, 235, 0.18), transparent 70%)",
            }}
          />

          <div
            className="relative w-full transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(900px) rotateY(${tilt.x * 0.4}deg) rotateX(${-tilt.y * 0.4}deg)`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE}/profile.png`}
              alt={`Portrait of ${PROFILE.name}`}
              width={420}
              height={520}
              className="fo-photo w-full"
              style={{ aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "top center" }}
            />

            {/* Floating Telemetry Chips */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold mono absolute -top-3 -left-3 shadow-lg backdrop-blur-md"
              style={{
                background: "var(--fo-card)",
                border: "1px solid var(--fo-border-strong)",
                color: "var(--fo-ink)",
              }}
            >
              <Database size={13} style={{ color: "var(--fo-accent)" }} />
              <span>ClickHouse · Redshift</span>
            </div>

            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold mono absolute bottom-3 -right-3 shadow-lg backdrop-blur-md"
              style={{
                background: "var(--fo-card)",
                border: "1px solid rgba(16, 185, 129, 0.45)",
                color: "var(--fo-ink)",
              }}
            >
              <Activity size={13} className="text-emerald-400" />
              <span>131 DAGs · 99%+ SLA</span>
            </div>
          </div>

          <p className="relative mt-4 text-center text-[13.5px] sm:text-[14px] italic fo-muted leading-relaxed px-2 font-normal">
            &ldquo;Debug your history, open-source what you learn, and keep deploying a better version of yourself.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
