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
  MessageCircle,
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
        `Could not reach the mail relay right now. Please email directly at ${PROFILE.email} or use WhatsApp.`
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

  const whatsappHref = `https://wa.me/${PROFILE.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello Shashank, I saw your portfolio and would like to connect."
  )}`;

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Connect: ${formData.fullName || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || "-"}\n\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20 lg:min-h-[680px] flex items-center"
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
        {/* Seamless dark left-side & top/bottom vignettes blending into #020617 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(2, 6, 23, 0.94) 0%, rgba(2, 6, 23, 0.78) 34%, rgba(2, 6, 23, 0.18) 62%, rgba(2, 6, 23, 0.04) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{ background: "linear-gradient(to bottom, #020617 0%, transparent 100%)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{ background: "linear-gradient(to top, #020617 0%, rgba(2, 6, 23, 0.55) 45%, transparent 100%)" }}
        />
        {/* Soft corner blend over bottom-right */}
        <div
          className="absolute bottom-0 right-0 w-36 h-24"
          style={{ background: "radial-gradient(circle at 100% 100%, #020617 15%, transparent 72%)" }}
        />
      </div>

      {/* Main Content Container: Sleek Left Card (~40% width) + Completely Open Right Earth Showcase */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full lg:w-[42%] lg:max-w-[560px]">
          <div
            className="rounded-3xl p-5 sm:p-7"
            style={{
              background: "rgba(5, 13, 34, 0.74)",
              border: "1px solid rgba(56, 189, 248, 0.36)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow:
                "0 0 36px rgba(14, 165, 233, 0.16), 0 20px 48px rgba(2, 6, 23, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
            }}
          >
            {/* Status Pill Badge */}
            <div
              className="inline-flex items-center gap-2 mono text-[10.5px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full"
              style={{
                background: "rgba(6, 182, 212, 0.12)",
                border: "1px solid rgba(56, 189, 248, 0.35)",
                color: "#38bdf8",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              CONTACT &amp; COLLABORATION
            </div>

            {/* Big Highlighted Main Headline */}
            <h2 className="mt-3.5 text-[28px] sm:text-[34px] xl:text-[38px] font-extrabold leading-[1.12] tracking-tight fo-ink">
              Let&apos;s Build Something{" "}
              <span className="fo-gradient-text block sm:inline">Amazing Together.</span>
            </h2>

            <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-relaxed fo-body">
              Open to Data Engineering, Analytics Engineering, and challenging technology opportunities. Reach out for projects, partnerships, or team roles.
            </p>

            {/* Compact Contact Detail Pill Badges */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "email")}
                title="Copy email address"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[12px] font-medium transition-all cursor-pointer hover:border-sky-400"
                style={{
                  background: "rgba(8, 19, 44, 0.88)",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  color: "#f8fafc",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${LOGO}/gmail.svg`} alt="" width={14} height={14} style={{ width: 14, height: 14, objectFit: "contain" }} />
                <span className="mono text-[11.5px]">{PROFILE.email}</span>
                {copiedField === "email" ? (
                  <Check size={12} className="text-emerald-400" />
                ) : (
                  <Copy size={11} className="text-slate-400" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "phone")}
                title="Copy phone number"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[12px] font-medium transition-all cursor-pointer hover:border-emerald-400"
                style={{
                  background: "rgba(8, 19, 44, 0.88)",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  color: "#f8fafc",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${LOGO}/whatsapp.svg`} alt="" width={14} height={14} style={{ width: 14, height: 14, objectFit: "contain" }} />
                <span className="mono text-[11.5px]">{PROFILE.phone}</span>
                {copiedField === "phone" ? (
                  <Check size={12} className="text-emerald-400" />
                ) : (
                  <Copy size={11} className="text-slate-400" />
                )}
              </button>

              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[12px] font-medium transition-all hover:border-sky-400"
                style={{
                  background: "rgba(8, 19, 44, 0.88)",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  color: "#e2e8f0",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${LOGO}/linkedin.svg`} alt="" width={13} height={13} style={{ width: 13, height: 13, objectFit: "contain" }} />
                <span>LinkedIn</span>
                <ExternalLink size={10} className="text-sky-400" />
              </a>

              <a
                href={PROFILE.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[12px] font-medium transition-all hover:border-sky-400"
                style={{
                  background: "rgba(8, 19, 44, 0.88)",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  color: "#e2e8f0",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${LOGO}/github.svg`} alt="" width={13} height={13} style={{ width: 13, height: 13, objectFit: "contain" }} />
                <span>GitHub</span>
                <ExternalLink size={10} className="text-sky-400" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[12px] font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20"
                style={{
                  background: "rgba(16, 185, 129, 0.12)",
                  border: "1px solid rgba(16, 185, 129, 0.36)",
                }}
              >
                <MessageCircle size={12} />
                <span>WhatsApp</span>
              </a>

              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11.5px] font-medium text-slate-300"
                style={{
                  background: "rgba(8, 19, 44, 0.65)",
                  border: "1px solid rgba(148, 163, 184, 0.22)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <MapPin size={11} className="text-sky-400" />
                <span>Pune / Nagpur · Remote</span>
              </span>
            </div>

            <div className="my-4" style={{ borderTop: "1px solid rgba(56, 189, 248, 0.18)" }} />

            {/* Clean Direct Message Form */}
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
                  <div className="text-[11.5px] fo-muted">
                    <strong className="fo-ink">From:</strong> {submittedData.email}
                    {submittedData.phone ? ` · ${submittedData.phone}` : ""}
                  </div>
                </div>

                <button type="button" onClick={handleReset} className="fo-btn w-full justify-center">
                  ← Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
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
                    className="p-2.5 rounded-xl flex items-start justify-between gap-2 text-[11.5px]"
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
      </div>
    </section>
  );
}
