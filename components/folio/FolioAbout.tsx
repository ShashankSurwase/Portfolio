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
    <section id="about" className="py-14 sm:py-20 relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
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

        {/* Top Row: Larger Circular Glowing Portrait (No Overlay Badges) + Bio Narrative */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-14 items-center">
          {/* Left: Enlarged Clean Circular Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="flex flex-col items-center relative mx-auto w-full max-w-[420px]"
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
                className="fo-orbit-ring absolute -inset-4 rounded-full pointer-events-none"
                style={{
                  border: "1.5px dashed rgba(56, 189, 248, 0.45)",
                }}
              />

              {/* Secondary Subtle Gradient Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(56, 189, 248, 0.58), rgba(37, 99, 235, 0.28), rgba(139, 92, 246, 0.48))",
                  padding: "2px",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />

              {/* Enlarged Circular Portrait */}
              <div
                className="relative w-64 h-64 sm:w-80 sm:h-80 xl:w-[370px] xl:h-[370px] rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(56, 189, 248, 0.52)",
                  boxShadow: "0 0 46px rgba(14, 165, 233, 0.30), 0 20px 40px rgba(2, 6, 23, 0.80)",
                  background: "rgba(8, 19, 44, 0.85)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}/profile.png`}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={420}
                  height={420}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Personal Motto Quote Below Circle */}
            <p className="relative mt-6 text-center text-[13.5px] sm:text-[14px] italic fo-muted leading-relaxed px-3 max-w-md">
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

        {/* Bottom Row: My Engineering Philosophy & Goal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 sm:mt-12 fo-card p-6 sm:p-8 rounded-2xl relative overflow-hidden"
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
