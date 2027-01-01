"use client";
import React, { useRef, useState } from "react";
import {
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
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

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
      if (WEB3FORMS_KEY) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Portfolio Contact from ${formData.fullName.trim()} (Ref: ${refId})`,
            from_name: formData.fullName.trim(),
            replyto: formData.email.trim(),
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim() || "Not provided",
            message: formData.message.trim(),
          }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.success) {
          throw new Error(data?.message || "Web3Forms relay unavailable.");
        }
      } else {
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
        `Mail relay unreachable from this network. Use 1-click Gmail Web or your email app below to deliver pre-filled directly to ${PROFILE.email}.`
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

  const fallbackSubject = `Portfolio Connect: ${formData.fullName || "Inquiry"}`;
  const fallbackBody = `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || "-"}\n\n${formData.message}`;

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(fallbackSubject)}&body=${encodeURIComponent(fallbackBody)}`;

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    fallbackSubject
  )}&body=${encodeURIComponent(fallbackBody)}`;

  return (
    <section
      ref={sectionRef}
      id="contact"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((c) => ({ ...c, active: false }))}
      className="relative overflow-hidden py-12 sm:py-16"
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
              "linear-gradient(90deg, rgba(2, 6, 23, 0.90) 0%, rgba(2, 6, 23, 0.68) 40%, rgba(2, 6, 23, 0.20) 70%, rgba(2, 6, 23, 0.12) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-48"
          style={{ background: "linear-gradient(to bottom, #020617 0%, rgba(2, 6, 23, 0.72) 48%, transparent 100%)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20"
          style={{ background: "linear-gradient(to top, #020617 0%, rgba(2, 6, 23, 0.55) 45%, transparent 100%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-36 h-24"
          style={{ background: "radial-gradient(circle at 100% 100%, #020617 15%, transparent 72%)" }}
        />
      </div>

      {/* Interactive Cursor Glow Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(56, 189, 248, 0.13), rgba(37, 99, 235, 0.05) 42%, transparent 70%)`,
        }}
      />

      {/* Main Content Container aligned cleanly to max-w-[1600px] */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Heading matching other sections */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="fo-kicker mb-2">Connect With Me</div>
          <h2 className="text-[32px] sm:text-[40px] font-bold">Get in Touch</h2>
          <div className="fo-underline fo-underline-center" />
        </div>

        {/* Left = Compact Contact Details + Form | Right = High-Contrast Collaboration Card Above Earth */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN (5 cols): Contact Details & Message Box */}
          <div className="lg:col-span-5">
            <div
              className="fo-card p-5 sm:p-6 rounded-2xl space-y-4 transition-all duration-300 hover:border-sky-400/80"
              style={{
                background: "rgba(5, 13, 34, 0.78)",
                border: "1px solid rgba(56, 189, 248, 0.34)",
                boxShadow:
                  "0 0 28px rgba(14, 165, 233, 0.14), 0 18px 44px rgba(2, 6, 23, 0.80), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
              }}
            >
              {/* Merged Badge inside Left Contact Details Box */}
              <div
                className="inline-flex items-center gap-2 mono text-[10.5px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full"
                style={{
                  background: "rgba(6, 182, 212, 0.14)",
                  border: "1px solid rgba(56, 189, 248, 0.36)",
                  color: "#7dd3fc",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                CONTACT &amp; COLLABORATION
              </div>

              {/* Compact Contact Rows (No Location, No GitHub, Single Call/WhatsApp Number with Logo) */}
              <div className="space-y-2">
                {/* 1. Email */}
                <div
                  className="px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2.5 transition-all duration-200 hover:border-sky-400/80 hover:bg-sky-950/35"
                  style={{
                    background: "rgba(2, 6, 23, 0.60)",
                    border: "1px solid rgba(56, 189, 248, 0.22)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(8, 19, 44, 0.90)", border: "1px solid var(--fo-border)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${LOGO}/gmail.svg`} alt="Email" width={16} height={16} style={{ width: 16, height: 16, objectFit: "contain" }} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold tracking-wider uppercase fo-muted">Email</span>
                      <span className="block mono text-[12px] sm:text-[12.5px] font-semibold fo-ink truncate select-all">
                        {PROFILE.email}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, "email")}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium flex-shrink-0 cursor-pointer transition-colors hover:border-sky-400"
                    style={{
                      background: "rgba(8, 19, 44, 0.90)",
                      border: "1px solid var(--fo-border)",
                      color: copiedField === "email" ? "#34d399" : "var(--fo-ink)",
                    }}
                  >
                    {copiedField === "email" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="fo-muted" />}
                    <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                {/* 2. Call / WhatsApp (with WhatsApp & Phone Logos) + LinkedIn Split */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div
                    className="px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-all duration-200 hover:border-emerald-400/80 hover:bg-emerald-950/25"
                    style={{
                      background: "rgba(2, 6, 23, 0.60)",
                      border: "1px solid rgba(56, 189, 248, 0.22)",
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(8, 19, 44, 0.90)", border: "1px solid rgba(16, 185, 129, 0.35)" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`${LOGO}/whatsapp.svg`} alt="WhatsApp" width={16} height={16} style={{ width: 16, height: 16, objectFit: "contain" }} />
                      </span>
                      <div className="min-w-0">
                        <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase fo-muted">
                          <Phone size={9} className="text-emerald-400 flex-shrink-0" />
                          <span>Call / WhatsApp</span>
                        </span>
                        <span className="block mono text-[11.5px] font-semibold fo-ink truncate select-all">
                          {PROFILE.phone}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.phone, "phone")}
                      title="Copy number"
                      className="flex items-center justify-center px-2 py-1 rounded-lg text-[11px] font-medium flex-shrink-0 cursor-pointer transition-colors hover:border-emerald-400"
                      style={{
                        background: "rgba(8, 19, 44, 0.90)",
                        border: "1px solid var(--fo-border)",
                        color: copiedField === "phone" ? "#34d399" : "var(--fo-ink)",
                      }}
                    >
                      {copiedField === "phone" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} className="fo-muted" />}
                    </button>
                  </div>

                  <a
                    href={PROFILE.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-all duration-200 hover:border-sky-400/80 hover:bg-sky-950/35 group"
                    style={{
                      background: "rgba(2, 6, 23, 0.60)",
                      border: "1px solid rgba(56, 189, 248, 0.22)",
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(8, 19, 44, 0.90)", border: "1px solid var(--fo-border)" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`${LOGO}/linkedin.svg`} alt="LinkedIn" width={15} height={15} style={{ width: 15, height: 15, objectFit: "contain" }} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold tracking-wider uppercase fo-muted">LinkedIn</span>
                        <span className="block text-[12px] font-semibold fo-ink truncate group-hover:text-[var(--fo-accent)]">
                          Shashank Surwase
                        </span>
                      </div>
                    </div>
                    <ExternalLink size={13} className="fo-muted group-hover:text-[var(--fo-accent)] flex-shrink-0" />
                  </a>
                </div>
              </div>

              <div style={{ borderTop: "1px solid rgba(56, 189, 248, 0.18)" }} />

              {/* Compact Message Form */}
              {submittedData ? (
                <div className="py-3 text-center space-y-3.5">
                  <div
                    className="w-11 h-11 rounded-full mx-auto flex items-center justify-center"
                    style={{
                      background: "rgba(16, 185, 129, 0.14)",
                      border: "1px solid rgba(16, 185, 129, 0.38)",
                      color: "#10b981",
                    }}
                  >
                    <CheckCircle2 size={22} />
                  </div>

                  <div>
                    <h3 className="text-[19px] font-bold fo-ink">Message Sent Successfully</h3>
                    <p className="text-[13px] fo-muted mt-1">
                      Thank you, <strong className="fo-ink">{submittedData.fullName}</strong>. Forwarded directly to my inbox.
                    </p>
                  </div>

                  <div
                    className="p-3 rounded-xl text-left space-y-1.5"
                    style={{ background: "rgba(2, 6, 23, 0.55)", border: "1px solid var(--fo-border)" }}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider" style={{ color: "var(--fo-accent)" }}>
                        Direct Inbox Delivery
                      </span>
                      <span
                        className="mono text-[10.5px] font-semibold px-2 py-0.5 rounded fo-muted"
                        style={{ background: "var(--fo-card)", border: "1px solid var(--fo-border)" }}
                      >
                        Ref: {submittedData.refId}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[12px] mono font-semibold fo-ink">
                      <Mail size={13} style={{ color: "var(--fo-accent)" }} className="flex-shrink-0" />
                      <span>{PROFILE.email}</span>
                    </div>
                  </div>

                  <button type="button" onClick={handleReset} className="fo-btn w-full justify-center">
                    ← Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="contact-name" className="block text-[11.5px] font-semibold fo-ink mb-1">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your Name"
                        className="w-full px-3 py-2 rounded-xl text-[13px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.fullName ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                        }}
                      />
                      {errors.fullName && <p className="text-[11px] text-red-400 mt-0.5">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[11.5px] font-semibold fo-ink mb-1">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3 py-2 rounded-xl text-[13px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                        style={{
                          background: "rgba(2, 6, 23, 0.58)",
                          border: `1px solid ${errors.email ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                        }}
                      />
                      {errors.email && <p className="text-[11px] text-red-400 mt-0.5">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-[11.5px] font-semibold fo-ink mb-1">
                      Phone <span className="fo-muted font-normal">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2 rounded-xl text-[13px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all"
                      style={{
                        background: "rgba(2, 6, 23, 0.58)",
                        border: `1px solid ${errors.phone ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                      }}
                    />
                    {errors.phone && <p className="text-[11px] text-red-400 mt-0.5">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[11.5px] font-semibold fo-ink mb-1">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about a role, data engineering project, or question..."
                      className="w-full px-3 py-2 rounded-xl text-[13px] fo-ink focus:outline-none focus:ring-2 focus:ring-[var(--fo-accent)] transition-all resize-none"
                      style={{
                        background: "rgba(2, 6, 23, 0.58)",
                        border: `1px solid ${errors.message ? "#ef4444" : "rgba(56, 189, 248, 0.25)"}`,
                      }}
                    />
                    {errors.message && <p className="text-[11px] text-red-400 mt-0.5">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <div
                      className="p-3 rounded-xl space-y-2 text-[11.5px]"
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
                      <div className="flex flex-wrap gap-2 pl-5">
                        <a
                          href={gmailComposeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/20 border border-sky-400/50 text-sky-200 font-semibold hover:bg-sky-500/30 transition-colors"
                        >
                          Send via Gmail Web →
                        </a>
                        <a
                          href={mailtoFallbackHref}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-600/60 text-slate-200 font-semibold hover:border-sky-400 transition-colors"
                        >
                          Open Email App
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="fo-btn w-full justify-center !py-2.5 !text-[13.5px] disabled:opacity-65 cursor-pointer !rounded-xl"
                  >
                    {isSubmitting ? (
                      "Sending Message..."
                    ) : (
                      <>
                        Send Message <Send size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): High-Contrast Box-Free Typography Above Earth Horizon */}
          <div className="lg:col-span-7 flex flex-col justify-between lg:min-h-[460px]">
            <div className="lg:ml-auto lg:text-right max-w-xl pt-2 lg:pt-4">
              <h3
                className="text-[32px] sm:text-[40px] xl:text-[46px] font-extrabold leading-[1.08] tracking-tight text-white"
                style={{
                  textShadow:
                    "0 2px 12px rgba(2, 6, 23, 1), 0 6px 28px rgba(2, 6, 23, 0.96)",
                }}
              >
                Let&apos;s Build Something{" "}
                <span
                  className="block"
                  style={{
                    color: "#7dd3fc",
                    textShadow:
                      "0 2px 12px rgba(2, 6, 23, 1), 0 4px 26px rgba(2, 6, 23, 0.98), 0 0 26px rgba(56, 189, 248, 0.45)",
                  }}
                >
                  Amazing Together.
                </span>
              </h3>

              <p
                className="mt-4 text-[15.5px] sm:text-[17px] leading-relaxed font-medium text-slate-100"
                style={{
                  textShadow:
                    "0 2px 14px rgba(2, 6, 23, 1), 0 1px 6px rgba(2, 6, 23, 0.95)",
                }}
              >
                Knowledge grows when shared, ideas flourish when discussed, and opportunities multiply when people collaborate.
              </p>
            </div>

            {/* Bottom space stays open over the Earth globe & telemetry HUD */}
            <div className="hidden lg:block h-44" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
