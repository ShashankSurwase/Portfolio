"use client";
import React from "react";
import { Award, CheckCircle2, ExternalLink, GraduationCap } from "lucide-react";

const BASE = "/Portfolio";

interface EarnedCert {
  name: string;
  issuer: string;
  category: string;
  completedDate: string;
  statusLabel: string;
  logoSrc: string;
  logoBg: string;
  logoRoundedFull?: boolean;
  certificateHref?: string;
  summary: string;
  skills: string[];
}

const EARNED_CERTS: EarnedCert[] = [
  {
    name: "PG Diploma in Big Data Analytics (PG-DBDA)",
    issuer: "C-DAC ACTS / KNOW-IT · Pune",
    category: "Post Graduate Big Data Program",
    completedDate: "Feb 2020 – Jan 2021 · Grade A",
    statusLabel: "Completed",
    logoSrc: `${BASE}/cdaclogo.jpeg`,
    logoBg: "#000000",
    logoRoundedFull: true,
    summary:
      "Intensive 24-week postgraduate big data engineering diploma covering distributed storage & processing, relational/NoSQL databases, Linux & cloud computing, statistical analytics, BI, and practical machine learning.",
    skills: [
      "Python & R",
      "Java (OOP)",
      "Linux & Shell",
      "AWS & Cloud",
      "SQL / PostgreSQL",
      "MongoDB (NoSQL)",
      "Apache Hadoop (HDFS)",
      "Apache Spark & PySpark",
      "Apache Kafka",
      "Scikit-Learn (ML)",
      "Tableau & Power BI",
      "Capstone Project",
    ],
  },
  {
    name: "Databricks Fundamentals Accreditation",
    issuer: "Databricks Academy",
    category: "Lakehouse & Data Intelligence",
    completedDate: "Issued Dec 30, 2026",
    statusLabel: "Accredited",
    logoSrc: `${BASE}/logos/databricks.svg`,
    logoBg: "rgba(255, 54, 33, 0.10)",
    certificateHref: `${BASE}/certificate1.pdf`,
    summary:
      "Official Databricks accreditation covering the unified Lakehouse paradigm combining data lakes & warehouses, open-source Delta Lake reliability, distributed Spark/Photon compute, and centralized governance.",
    skills: [
      "Lakehouse Architecture",
      "Delta Lake (ACID)",
      "Time Travel Versioning",
      "Unity Catalog",
      "3-Level Namespace",
      "Apache Spark",
      "Photon Engine",
      "Databricks SQL",
      "Databricks Workflows",
      "MLflow & Mosaic AI",
    ],
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    category: "Cloud Core & Architecture",
    completedDate: "Completed Dec 31, 2026",
    statusLabel: "Completed",
    logoSrc: `${BASE}/logos/aws_color.svg`,
    logoBg: "#ffffff",
    certificateHref: `${BASE}/certificate2.pdf`,
    summary:
      "Official AWS Training foundational credential covering cloud compute, S3 storage classes, VPC networking & security layers, managed databases, serverless services, and AWS cost & billing governance.",
    skills: [
      "IAM & Least Privilege",
      "Shared Responsibility",
      "EC2, ELB & Auto Scaling",
      "AWS Lambda (Serverless)",
      "Amazon S3 & EBS/EFS",
      "VPC, Subnets & SG/NACL",
      "Amazon RDS & DynamoDB",
      "CloudWatch & CloudTrail",
      "Billing, Budgets & Pricing",
    ],
  },
];

export default function FolioCertifications() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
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
            Industry accreditations and postgraduate big data specialization with official curricula and verifiable certificates.
          </p>
        </div>

        {/* 3-Column Credentials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EARNED_CERTS.map((cert) => (
            <div
              key={cert.name}
              className="fo-card fo-card-hover p-5 sm:p-6 rounded-2xl flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 flex-shrink-0 flex items-center justify-center p-2 ${
                      cert.logoRoundedFull ? "rounded-full" : "rounded-2xl"
                    }`}
                    style={{
                      background: cert.logoBg,
                      border: "1px solid rgba(56, 189, 248, 0.28)",
                      boxShadow: "0 4px 16px rgba(2, 6, 23, 0.35)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.logoSrc}
                      alt={`${cert.issuer} logo`}
                      width={42}
                      height={42}
                      className={cert.logoRoundedFull ? "rounded-full" : ""}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider mono" style={{ color: "var(--fo-accent)" }}>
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
                        <CheckCircle2 size={11} />
                        <span>{cert.statusLabel}</span>
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-[17px] sm:text-[18px] font-bold fo-ink leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-[12px] fo-muted font-medium mt-0.5 mono">{cert.completedDate}</p>
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] fo-body leading-relaxed">{cert.summary}</p>

                <div className="mt-4">
                  <div className="mono text-[10.5px] uppercase tracking-wider fo-muted mb-2">
                    Core Course Modules &amp; Tech Covered
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span key={s} className="fo-tag !text-[11px] !py-0.5 !px-2.5">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3.5 flex items-center justify-between gap-3" style={{ borderTop: "1px solid var(--fo-border)" }}>
                <span className="mono text-[11px] fo-muted">{cert.category}</span>
                {cert.certificateHref ? (
                  <a
                    href={cert.certificateHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fo-btn !py-2 !px-3.5 !text-[12px] flex-shrink-0 !rounded-full"
                  >
                    View Certificate <ExternalLink size={13} />
                  </a>
                ) : (
                  <a
                    href="#experience"
                    className="fo-btn-light !py-2 !px-3.5 !text-[12px] flex-shrink-0 !rounded-full"
                  >
                    <GraduationCap size={13} /> Academic Record
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
