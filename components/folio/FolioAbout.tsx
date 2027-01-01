"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Database, BarChart3, Workflow, Compass, Sparkles, MapPin, Briefcase } from "lucide-react";
import { PROFILE } from "@/lib/profile";

const BASE = "/Portfolio";

interface CapabilityPillar {
  title: string;
  description: string;
  accent: string;
  softBg: string;
  border: string;
  glow: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PILLARS: CapabilityPillar[] = [
  {
    title: "Data Engineering & Platform Development",
    description:
      "Designing scalable data pipelines, integrating multiple data sources, developing ETL/ELT workflows, and building reliable data infrastructure using Python, SQL, Apache Airflow, PostgreSQL, ClickHouse, and cloud technologies.",
    accent: "#38bdf8",
    softBg: "rgba(56, 189, 248, 0.14)",
    border: "rgba(56, 189, 248, 0.34)",
    glow: "0 0 28px rgba(56, 189, 248, 0.18)",
    icon: Database,
  },
  {
    title: "Analytics Engineering & Business Intelligence",
    description:
      "Transforming raw data into structured analytical datasets, developing KPI frameworks, engineering reporting systems, and building interactive dashboards that provide meaningful business insights.",
    accent: "#a78bfa",
    softBg: "rgba(139, 92, 246, 0.15)",
    border: "rgba(167, 139, 250, 0.34)",
    glow: "0 0 28px rgba(139, 92, 246, 0.18)",
    icon: BarChart3,
  },
  {
    title: "Intelligent Automation & Integration",
    description:
      "Developing Python-based automation, API integrations, automated reporting workflows, and intelligent solutions that eliminate repetitive processes, improve operational efficiency, and streamline business workflows.",
    accent: "#34d399",
    softBg: "rgba(16, 185, 129, 0.14)",
    border: "rgba(52, 211, 153, 0.34)",
    glow: "0 0 28px rgba(16, 185, 129, 0.18)",
    icon: Workflow,
  },
];

export default function FolioAbout() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section id="about" className="py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <div className="fo-kicker">Who I Am &amp; How I Build</div>
          <h2 className="text-[32px] sm:text-[42px] font-bold mt-1">About Me</h2>
          <div className="fo-underline fo-underline-center" />
        </motion.div>

        {/* Top Row: Circular Glowing Portrait Frame + Narrative Intro */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-14 items-center">
          {/* Left: Shifted Portrait in Animated Circular Cyber-Halo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="flex flex-col items-center relative mx-auto w-full max-w-[360px]"
          >
            {/* Ambient Radial Aura */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full blur-3xl opacity-55 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, rgba(56, 189, 248, 0.36), rgba(37, 99, 235, 0.22), transparent 72%)",
              }}
            />

            {/* Interactive 3D Tilt Circular Frame */}
            <div
              className="relative flex items-center justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(900px) rotateY(${tilt.x * 0.45}deg) rotateX(${-tilt.y * 0.45}deg)`,
              }}
            >
              {/* Outer Rotating Orbital Ring */}
              <div
                aria-hidden="true"
                className="fo-orbit-ring absolute -inset-3.5 rounded-full pointer-events-none"
                style={{
                  border: "1.5px dashed rgba(56, 189, 248, 0.45)",
                }}
              />

              {/* Secondary Subtle Glow Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(56, 189, 248, 0.55), rgba(37, 99, 235, 0.25), rgba(139, 92, 246, 0.45))",
                  padding: "2px",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />

              {/* Circular Portrait */}
              <div
                className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(56, 189, 248, 0.5)",
                  boxShadow: "0 0 42px rgba(14, 165, 233, 0.28), 0 18px 36px rgba(2, 6, 23, 0.78)",
                  background: "rgba(8, 19, 44, 0.85)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}/profile.png`}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={360}
                  height={360}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Identity Pills Anchored Around Circle */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold mono absolute top-2 -left-4 shadow-lg backdrop-blur-md"
                style={{
                  background: "rgba(8, 19, 44, 0.88)",
                  border: "1px solid var(--fo-border-strong)",
                  color: "var(--fo-ink)",
                }}
              >
                <Briefcase size={12} style={{ color: "var(--fo-accent)" }} />
                <span>5+ Years Exp</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold mono absolute bottom-3 -right-4 shadow-lg backdrop-blur-md"
                style={{
                  background: "rgba(8, 19, 44, 0.88)",
                  border: "1px solid rgba(52, 211, 153, 0.45)",
                  color: "var(--fo-ink)",
                }}
              >
                <MapPin size={12} className="text-emerald-400" />
                <span>Pune · Remote / Hybrid</span>
              </motion.div>
            </div>

            {/* Personal Motto Quote Below Circle */}
            <p className="relative mt-6 text-center text-[13.5px] italic fo-muted leading-relaxed px-3">
              &ldquo;Debug your history, open-source what you learn, and keep deploying a better version of yourself.&rdquo;
            </p>
          </motion.div>

          {/* Right: Editorial Bio Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.75] fo-body"
          >
            <h3 className="text-[24px] sm:text-[32px] font-bold leading-snug fo-ink">
              Engineering Data into <span className="fo-gradient-text">Intelligence.</span>
            </h3>

            <p>
              I&apos;m a{" "}
              <strong className="fo-ink font-semibold">
                Data Engineer, Analytics Engineer, and Automation Engineer
              </strong>{" "}
              with 5+ years of experience designing and developing data-driven systems, scalable analytical platforms,
              and intelligent automation solutions.
            </p>

            <p>
              My work revolves around transforming complex, fragmented data into reliable, structured, and actionable
              information. I work across the complete data lifecycle — from data extraction, integration, and pipeline
              engineering to data modelling, analytics, visualization, and business process automation.
            </p>

            <p>
              Over the years, I&apos;ve contributed to engineering and analytics initiatives across{" "}
              <strong className="fo-ink font-semibold">
                E-Commerce, Education Technology, and Renewable Energy
              </strong>
              , working with diverse data sources, business applications, and operational systems. My experience includes
              building automated ETL/ELT pipelines, integrating APIs and databases, developing analytical data
              warehouses, engineering reporting ecosystems, and delivering solutions that simplify complex business
              operations.
            </p>
          </motion.div>
        </div>

        {/* Middle Row: What I Bring to the Table (3 Pillars) */}
        <div className="mt-16">
          <div className="flex items-center gap-4 mb-7">
            <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, var(--fo-border))" }} />
            <h3 className="text-[20px] sm:text-[24px] font-bold fo-ink text-center">
              What I Bring to the Table
            </h3>
            <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, var(--fo-border), transparent)" }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="fo-card fo-card-hover p-6 sm:p-7 rounded-2xl flex flex-col gap-4"
                  style={{
                    borderColor: pillar.border,
                    boxShadow: `${pillar.glow}, var(--fo-shadow)`,
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: pillar.softBg,
                        color: pillar.accent,
                        border: `1px solid ${pillar.border}`,
                      }}
                    >
                      <Icon size={20} />
                    </span>
                    <h4 className="text-[17px] sm:text-[18px] font-bold fo-ink leading-snug">
                      {pillar.title}
                    </h4>
                  </div>

                  <p className="text-[14.5px] fo-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: My Engineering Philosophy & Goal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 fo-card p-6 sm:p-8 lg:p-9 rounded-2xl relative overflow-hidden"
          style={{
            borderColor: "var(--fo-border-strong)",
            background: "linear-gradient(145deg, rgba(8, 22, 52, 0.85), rgba(6, 15, 36, 0.78))",
          }}
        >
          <div className="flex flex-col md:flex-row items-start gap-5">
            <span
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "var(--fo-accent-soft)",
                color: "var(--fo-accent)",
                border: "1px solid var(--fo-border-strong)",
              }}
            >
              <Compass size={22} />
            </span>

            <div className="space-y-3 flex-1">
              <h3 className="text-[20px] sm:text-[23px] font-bold fo-ink">
                My Engineering Philosophy
              </h3>
              <p className="text-[15px] sm:text-[15.5px] fo-body leading-relaxed">
                I believe good engineering is not just about writing code or building systems — it&apos;s about
                understanding problems, designing practical solutions, and creating technology that delivers measurable
                value.
              </p>
              <p className="text-[15px] sm:text-[15.5px] fo-muted leading-relaxed">
                I focus on building solutions that are scalable, maintainable, data-driven, and aligned with real
                business requirements.
              </p>

              <div
                className="pt-4 mt-4 flex items-start sm:items-center gap-2.5"
                style={{ borderTop: "1px solid rgba(56, 189, 248, 0.2)" }}
              >
                <Sparkles size={17} className="flex-shrink-0 mt-0.5 sm:mt-0" style={{ color: "var(--fo-accent)" }} />
                <p className="text-[15.5px] sm:text-[17px] font-bold fo-ink leading-snug">
                  My goal is simple:{" "}
                  <span className="fo-gradient-text">
                    Build intelligent data systems that turn information into impact.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
