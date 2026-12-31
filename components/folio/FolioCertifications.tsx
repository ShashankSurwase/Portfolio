"use client";
import React from "react";
import { Award, CheckCircle2, ExternalLink } from "lucide-react";

const BASE = "/Portfolio";

interface EarnedCert {
  name: string;
  issuer: string;
  category: string;
  completedDate: string;
  badgeSrc: string;
  certificateHref: string;
  summary: string;
  skills: string[];
}

const EARNED_CERTS: EarnedCert[] = [
  {
    name: "Databricks Fundamentals Accreditation",
    issuer: "Databricks Academy",
    category: "Lakehouse & Big Data",
    completedDate: "Completed Dec 30, 2026",
    badgeSrc: `${BASE}/badges/databricks-fundamentals.svg`,
    certificateHref: `${BASE}/certificate1.pdf`,
    summary:
      "Verified foundational accreditation covering Databricks Lakehouse architecture, Delta Lake ACID transactions, Apache Spark processing, and Unity Catalog governance.",
    skills: ["Lakehouse Architecture", "Delta Lake", "Apache Spark", "Unity Catalog", "Databricks SQL"],
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    category: "Cloud Foundations",
    completedDate: "Completed Dec 31, 2026",
    badgeSrc: `${BASE}/badges/aws-cloud-practitioner.svg`,
    certificateHref: `${BASE}/certificate2.pdf`,
    summary:
      "Completed core AWS Cloud training covering compute, S3 storage, networking, IAM security, serverless patterns, cloud pricing models, and Well-Architected principles.",
    skills: ["AWS Cloud Core", "IAM & Security", "S3 & Compute", "Serverless & Redshift", "Cloud Pricing"],
  },
];

export default function FolioCertifications() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ background: "var(--fo-accent-soft)", color: "var(--fo-accent)", border: "1px solid var(--fo-border)" }}
          >
            <Award size={14} /> Verified Credentials
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Certifications</h2>
          <div className="fo-underline fo-underline-center" />
          <p className="mt-3.5 text-[15px] sm:text-[16px] fo-muted max-w-2xl mx-auto">
            Completed industry certifications with verifiable badges and certificates.
          </p>
        </div>

        {/* Earned / Completed Certifications with Badges & PDF Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EARNED_CERTS.map((cert) => (
            <div
              key={cert.name}
              className="fo-card fo-card-hover p-5 sm:p-6 rounded-2xl flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.badgeSrc}
                    alt={`${cert.name} badge`}
                    width={84}
                    height={92}
                    style={{ width: 84, height: 92, objectFit: "contain" }}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11.5px] font-bold uppercase tracking-wider mono" style={{ color: "var(--fo-accent)" }}>
                      {cert.issuer}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{
                        background: "rgba(16, 185, 129, 0.14)",
                        border: "1px solid rgba(16, 185, 129, 0.4)",
                        color: "#34d399",
                      }}
                    >
                      <CheckCircle2 size={12} />
                      <span>Completed</span>
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-[17px] sm:text-[18.5px] font-bold fo-ink leading-snug">
                    {cert.name}
                  </h3>
                  <p className="text-[12px] fo-muted font-medium mt-0.5 mono">{cert.completedDate}</p>
                  <p className="mt-2 text-[13.5px] fo-body leading-relaxed">{cert.summary}</p>
                </div>
              </div>

              <div className="pt-3.5 flex flex-wrap items-center justify-between gap-3" style={{ borderTop: "1px solid var(--fo-border)" }}>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((s) => (
                    <span key={s} className="fo-tag !text-[11px]">{s}</span>
                  ))}
                </div>
                <a
                  href={cert.certificateHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fo-btn !py-2 !px-3.5 !text-[12px] flex-shrink-0 !rounded-full"
                >
                  View Certificate <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
