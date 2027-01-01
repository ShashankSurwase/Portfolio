"use client";
import React, { useState } from "react";
import {
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Send,
  CheckCircle2,
  Mail,
  Phone,
  AlertCircle,
} from "lucide-react";
import { PROFILE } from "@/lib/profile";

const BASE = "/Portfolio";
const LOGO = `${BASE}/logos`;

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

interface SubmittedMessageData {
  refId: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export default function FolioContact() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedMessageData | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validate = () => {
    const errs: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = "Please enter your name (at least 2 characters).";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (formData.phone.trim() && !/^[0-9+() -]{8,16}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please enter your message (at least 10 characters).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    setIsSubmitting(true);

    const refId = `SS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Portfolio Contact from ${formData.fullName.trim()} (Ref: ${refId})`,
          _template: "table",
          _captcha: "false",
          "Reference ID": refId,
          "Full Name": formData.fullName.trim(),
          "Email Address": formData.email.trim(),
          "Phone Number": formData.phone.trim() || "Not provided",
          Message: formData.message.trim(),
          "Submitted At (IST)": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || payload?.success === "false" || payload?.success === false) {
        throw new Error(payload?.message || "Unable to deliver right now.");
      }

      setSubmittedData({
        refId,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      });
    } catch {
      setSubmitError(
        `Could not reach the mail relay right now. Please email directly at ${PROFILE.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", phone: "", message: "" });
    setErrors({});
    setSubmitError(null);
    setSubmittedData(null);
  };

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Connect: ${formData.fullName || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || "-"}\n\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20 lg:min-h-[760px]"
      style={{
        background: "#020617",
        borderTop: "1px solid var(--fo-border)",
      }}
    >
      {/* Full-Bleed Holographic Earth Backdrop aligned to Bottom-Right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE}/getintouch.webp`}
          alt=""
          className="w-full h-full object-cover object-right-bottom opacity-95"
        />
        {/* Smooth dark left/top/bottom fades blending seamlessly into #020617 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(2, 6, 23, 0.92) 0%, rgba(2, 6, 23, 0.72) 38%, rgba(2, 6, 23, 0.16) 66%, rgba(2, 6, 23, 0.04) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{ background: "linear-gradient(to bottom, #020617 0%, rgba(2, 6, 23, 0.55) 55%, transparent 100%)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{ background: "linear-gradient(to top, #020617 0%, rgba(2, 6, 23, 0.55) 45%, transparent 100%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-36 h-24"
          style={{ background: "radial-gradient(circle at 100% 100%, #020617 15%, transparent 72%)" }}
        />
      </div>

      {/* Main Content Container aligned to same max-w-[1600px] grid as other sections */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Heading matching all other sections */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="fo-kicker mb-2">Connect With Me</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Get in Touch</h2>
          <div className="fo-underline fo-underline-center" />
        </div>

        {/* Two-Column Split: Left Contact Form & Details Card + Right Top CTA Above Earth */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN (5 cols): Direct Info Pills + Message Box */}
          <div className="lg:col-span-5">
            <div className="fo-card p-5 sm:p-6 rounded-2xl space-y-5">
              {/* Compact Contact Details List inside Card */}
              <div className="space-y-2.5">
                {/* 1. Email */}
                <div
                  className="px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2.5"
                  style={{
                    background: "rgba(2, 6, 23, 0.55)",
                    border: "1px solid var(--fo-border)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(8, 19, 44, 0.85)", border: "1px solid var(--fo-border)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${LOGO}/gmail.svg`} alt="Email" width={17} height={17} style={{ width: 17, height: 17, objectFit: "contain" }} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold tracking-wider uppercase fo-muted">Email</span>
                      <span className="block mono text-[12.5px] sm:text-[13px] font-semibold fo-ink truncate select-all">
                        {PROFILE.email}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, "email")}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-medium flex-shrink-0 cursor-pointer transition-colors hover:border-sky-400"
                    style={{
                      background: "rgba(8, 19, 44, 0.85)",
                      border: "1px solid var(--fo-border)",
                      color: copiedField === "email" ? "#34d399" : "var(--fo-ink)",
                    }}
                  >
                    {copiedField === "email" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="fo-muted" />}
                    <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                {/* 2. Single Combined Call & WhatsApp Number */}
                <div
                  className="px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2.5"
                  style={{
                    background: "rgba(2, 6, 23, 0.55)",
                    border: "1px solid var(--fo-border)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(8, 19, 44, 0.85)", border: "1px solid var(--fo-border)" }}
                    >
                      <Phone size={15} className="text-emerald-400" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold tracking-wider uppercase fo-muted">
                        Call / WhatsApp
                      </span>
                      <span className="block mono text-[12.5px] sm:text-[13px] font-semibold fo-ink truncate select-all">
                        {PROFILE.phone}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, "phone")}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-medium flex-shrink-0 cursor-pointer transition-colors hover:border-emerald-400"
                    style={{
                      background: "rgba(8, 19, 44, 0.85)",
                      border: "1px solid var(--fo-border)",
                      color: copiedField === "phone" ? "#34d399" : "var(--fo-ink)",
                    }}
                  >
                    {copiedField === "phone" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="fo-muted" />}
                    <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                {/* 3. LinkedIn + Location Row (No GitHub here per preference) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-colors hover:border-sky-400 group"
                    style={{
                      background: "rgba(2, 6, 23, 0.55)",
                      border: "1px solid var(--fo-border)",
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${LOGO}/linkedin.svg`} alt="LinkedIn" width={16} height={16} style={{ width: 16, height: 16, objectFit: "contain" }} />
                      <span className="text-[12.5px] font-semibold fo-ink truncate group-hover:text-[var(--fo-accent)]">
                        LinkedIn
                      </span>
                    </div>
                    <ExternalLink size={13} className="fo-muted group-hover:text-[var(--fo-accent)] flex-shrink-0" />
                  </a>

                  <div
                    className="px-3.5 py-2.5 rounded-xl flex items-center gap-2 text-[12px] font-medium fo-body"
                    style={{
                      background: "rgba(2, 6, 23, 0.55)",
                      border: "1px solid var(--fo-border)",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                    <MapPin size={13} className="text-sky-400 flex-shrink-0" />
                    <span className="truncate">Pune / Nagpur · Remote</span>
                  </div>
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--fo-border)" }} />

              {/* Message Form */}
              {submittedData ? (
                <div className="py-4 text-center space-y-4">
                  <div
                    className="w-12 h-12 rounded-full mx-auto flex items-center justify-center"
                    style={{
                      background: "rgba(16, 185, 129, 0.14)",
                      border: "1px solid rgba(16, 185, 129, 0.38)",
                      color: "#10b981",
                    }}
                  >
                    <CheckCircle2 size={24} />
                  </div>

                  <div>
                    <h3 className="text-[20px] font-bold fo-ink">Message Sent Successfully</h3>
                    <p className="text-[13.5px] fo-muted mt-1">
                      Thank you, <strong className="fo-ink">{submittedData.fullName}</strong>. Forwarded directly to my inbox.
                    </p>
                  </div>

                  <div
                    className="p-3.5 rounded-xl text-left space-y-1.5"
                    style={{ background: "rgba(2, 6, 23, 0.55)", border: "1px solid var(--fo-border)" }}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--fo-accent)" }}>
                        Direct Inbox Delivery
                      </span>
                      <span
                        className="mono text-[11px] font-semibold px-2 py-0.5 rounded fo-muted"
                        style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
                      >
                        Ref: {submittedData.refId}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[12.5px] mono font-semibold fo-ink">
                      <Mail size={14} style={{ color: "var(--fo-accent)" }} className="flex-shrink-0" />
                      <span>{PROFILE.email}</span>
                    </div>
                    <div className="text-[12px] fo-muted">
                      <strong className="fo-ink">From:</strong> {submittedData.email}
                      {submittedData.phone ? ` · ${submittedData.phone}` : ""}
                    </div>
                  </div>

                  <button type="button" onClick={handleReset} className="fo-btn w-full justify-center">
                    ← Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  <div>
                    <h3 className="text-[18px] font-bold fo-ink">Send Me a Message</h3>
                    <p className="text-[12.5px] fo-muted mt-0.5">
                      Delivered straight to <span className="mono text-sky-300">{PROFILE.email}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="contact-name" className="block text-[12px] font-semibold fo-ink mb-1">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your Name"
                        className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.fullName ? "#ef4444" : "var(--fo-border)"}`,
                        }}
                      />
                      {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[12px] font-semibold fo-ink mb-1">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.email ? "#ef4444" : "var(--fo-border)"}`,
                        }}
                      />
                      {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-[12px] font-semibold fo-ink mb-1">
                      Phone <span className="fo-muted font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                      style={{
                        background: "rgba(2, 6, 23, 0.58)",
                        border: `1px solid ${errors.phone ? "#ef4444" : "var(--fo-border)"}`,
                      }}
                    />
                    {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[12px] font-semibold fo-ink mb-1">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about a role, data engineering project, or question..."
                      className="w-full px-3.5 py-2 rounded-xl text-[13.5px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all resize-none"
                      style={{
                        background: "rgba(2, 6, 23, 0.58)",
                        border: `1px solid ${errors.message ? "#ef4444" : "var(--fo-border)"}`,
                      }}
                    />
                    {errors.message && <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <div
                      className="p-2.5 rounded-xl flex items-start justify-between gap-2 text-[12px]"
                      style={{
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.35)",
                        color: "#fca5a5",
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                      <a href={mailtoFallbackHref} className="underline font-semibold flex-shrink-0">
                        Open Email App
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="fo-btn w-full justify-center !py-2.5 !text-[14px] disabled:opacity-65 cursor-pointer !rounded-xl"
                  >
                    {isSubmitting ? (
                      "Sending Message..."
                    ) : (
                      <>
                        Send Message <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Positioned in Top-Right Dark Space ABOVE the Earth Globe */}
          <div className="lg:col-span-7 flex flex-col justify-between lg:min-h-[540px]">
            <div className="lg:ml-auto lg:text-right max-w-xl pt-1 lg:pt-2">
              <div
                className="inline-flex items-center gap-2 mono text-[11px] font-bold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full"
                style={{
                  background: "rgba(6, 182, 212, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  color: "#38bdf8",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                CONTACT &amp; COLLABORATION
              </div>

              <h3 className="mt-4 text-[30px] sm:text-[40px] xl:text-[46px] font-extrabold leading-[1.08] tracking-tight fo-ink">
                Let&apos;s Build Something{" "}
                <span className="fo-gradient-text block">Amazing Together.</span>
              </h3>

              <p className="mt-3.5 text-[15px] sm:text-[16px] leading-relaxed fo-body">
                Open to Data Engineering, Analytics Engineering, and challenging technology opportunities. Reach out for projects, partnerships, or team roles.
              </p>
            </div>

            {/* Bottom space stays 100% open over the glowing Earth & HUD telemetry tags */}
            <div className="hidden lg:block h-64" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
