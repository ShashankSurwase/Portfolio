"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { PROFILE } from "@/lib/profile";

const BASE = "/Portfolio";

export default function FolioAbout() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section
      id="about"
      className="pt-[68px] pb-6 sm:pt-[72px] sm:pb-8 lg:min-h-[100svh] lg:flex lg:items-center relative"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Compact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <div className="fo-kicker">Who I Am &amp; How I Build</div>
          <h2 className="text-[28px] sm:text-[34px] font-bold mt-0.5 leading-tight">About Me</h2>
          <div className="fo-underline fo-underline-center !mt-1.5" />
        </motion.div>

        {/* Top Row: Circular Glowing Portrait (No Overlay Badges) + Bio Narrative */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-[0.74fr_1.26fr] gap-6 lg:gap-10 items-center">
          {/* Left: Clean Circular Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="flex flex-col items-center relative mx-auto w-full max-w-[340px]"
          >
            {/* Ambient Radial Aura */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full blur-3xl opacity-55 pointer-events-none"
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

              {/* Secondary Subtle Gradient Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(56, 189, 248, 0.58), rgba(37, 99, 235, 0.28), rgba(139, 92, 246, 0.48))",
                  padding: "2px",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />

              {/* Circular Portrait Sized Cleanly for Single-Screen Fit */}
              <div
                className="relative w-56 h-56 sm:w-64 sm:h-64 xl:w-[276px] xl:h-[276px] rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(56, 189, 248, 0.52)",
                  boxShadow: "0 0 42px rgba(14, 165, 233, 0.28), 0 18px 36px rgba(2, 6, 23, 0.80)",
                  background: "rgba(8, 19, 44, 0.85)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}/profile.png`}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={340}
                  height={340}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Personal Motto Quote Below Circle */}
            <p className="relative mt-3.5 text-center text-[12.5px] sm:text-[13px] italic fo-muted leading-snug px-2 max-w-sm">
              &ldquo;Debug your history, open-source what you learn, and keep deploying a better version of yourself.&rdquo;
            </p>
          </motion.div>

          {/* Right: Editorial Bio Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-2.5 text-[14px] sm:text-[15px] leading-[1.6] fo-body"
          >
            <h3 className="text-[22px] sm:text-[26px] font-bold leading-snug fo-ink">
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

        {/* Bottom Row: My Engineering Philosophy & Goal (Fitted Inside Viewport) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-5 sm:mt-6 fo-card px-5 py-4 sm:px-6 sm:py-5 rounded-2xl relative overflow-hidden"
          style={{
            borderColor: "var(--fo-border-strong)",
            background: "linear-gradient(145deg, rgba(8, 22, 52, 0.85), rgba(6, 15, 36, 0.78))",
          }}
        >
          <div className="flex flex-col md:flex-row items-start gap-4">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "var(--fo-accent-soft)",
                color: "var(--fo-accent)",
                border: "1px solid var(--fo-border-strong)",
              }}
            >
              <Compass size={20} />
            </span>

            <div className="space-y-1.5 flex-1">
              <h3 className="text-[18px] sm:text-[20px] font-bold fo-ink">
                My Engineering Philosophy
              </h3>
              <p className="text-[13.5px] sm:text-[14.5px] fo-body leading-relaxed">
                I believe good engineering is not just about writing code or building systems — it&apos;s about
                understanding problems, designing practical solutions, and creating technology that delivers measurable
                value.
              </p>
              <p className="text-[13.5px] sm:text-[14.5px] fo-muted leading-relaxed">
                I focus on building solutions that are scalable, maintainable, data-driven, and aligned with real
                business requirements.
              </p>

              <div
                className="pt-2.5 mt-2.5 flex items-start sm:items-center gap-2"
                style={{ borderTop: "1px solid rgba(56, 189, 248, 0.2)" }}
              >
                <Sparkles size={15} className="flex-shrink-0 mt-0.5 sm:mt-0" style={{ color: "var(--fo-accent)" }} />
                <p className="text-[14px] sm:text-[15.5px] font-bold fo-ink leading-snug">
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
